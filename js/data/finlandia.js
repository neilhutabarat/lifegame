/* finlandia.js — Peta Wilayah Finlandia 100% (19 Maakunnat / Regions resmi). */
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
  var P = 'Finlandia (19 Maakunnat)';
  var DATA = {
    fi_helsinki: bangun(P, 'Uusimaa (Helsinki, Espoo, Vantaa & Porvoo)', [
      ['fi_hel_kota', 'Helsinki, Espoo, Vantaa, Porvoo & Hanko', 60.1699, 24.9384, 'kota', 'Senate Square Helsinki|Helsinki West Harbour (Feri ↔ Tallinn)|Espoo|Vantaa|Porvoo|Hanko', 0]
    ]),
    fi_varsinaissuomi: bangun(P, 'Varsinais-Suomi (Turku, Naantali & Salo)', [
      ['fi_tku_kota', 'Turku, Naantali, Salo & Uusikaupunki', 60.4518, 22.2666, 'pesisir', 'Turku Castle|Turku Port (Feri ↔ Stockholm/Åland)|Naantali|Salo', 0]
    ]),
    fi_satakunta: bangun(P, 'Satakunta (Pori & Rauma)', [
      ['fi_sat_kota', 'Pori, Rauma & Kankaanpää', 61.4851, 21.7974, 'pesisir', 'Pori|Old Rauma UNESCO|Harjavalta|Huittinen', 0]
    ]),
    fi_kantahame: bangun(P, 'Kanta-Häme (Hämeenlinna & Riihimäki)', [
      ['fi_kha_kota', 'Hämeenlinna, Riihimäki & Forssa', 60.9929, 24.4643, 'mulus', 'Häme Castle|Hämeenlinna|Riihimäki|Forssa', 0]
    ]),
    fi_pirkanmaa: bangun(P, 'Pirkanmaa (Tampere, Nokia & Valkeakoski)', [
      ['fi_pir_kota', 'Tampere, Nokia, Ylöjärvi & Sastamala', 61.4978, 23.7610, 'kota', 'Tampere Tammerkoski|Nokia|Ylöjärvi|Valkeakoski|Orivesi', 0]
    ]),
    fi_paijathame: bangun(P, 'Päijät-Häme (Lahti & Heinola)', [
      ['fi_pha_kota', 'Lahti, Hollola & Heinola', 60.9827, 25.6612, 'mulus', 'Lahti Ski Jump|Sibelius Hall|Heinola|Hollola', 0]
    ]),
    fi_kymenlaakso: bangun(P, 'Kymenlaakso (Kotka, Kouvola & Hamina)', [
      ['fi_kym_kota', 'Kouvola, Kotka, Hamina & Vaalimaa', 60.4664, 26.9458, 'pesisir', 'Kotka Port|Kouvola|Hamina|Vaalimaa (E18 ↔ Vyborg Rusia)', 0]
    ]),
    fi_etelakarjala: bangun(P, 'Etelä-Karjala / Karelia Selatan (Lappeenranta & Imatra)', [
      ['fi_ekr_kota', 'Lappeenranta, Imatra & Nuijamaa', 61.0587, 28.1887, 'mulus', 'Lappeenranta (Danau Saimaa)|Imatra|Nuijamaa (↔ Rusia)', 0]
    ]),
    fi_etelasavo: bangun(P, 'Etelä-Savo (Mikkeli, Savonlinna & Pieksämäki)', [
      ['fi_esv_kota', 'Mikkeli, Savonlinna & Pieksämäki', 61.6887, 27.2721, 'mulus', 'Mikkeli|Olavinlinna Castle Savonlinna|Pieksämäki', 0]
    ]),
    fi_pohjoissavo: bangun(P, 'Pohjois-Savo (Kuopio, Iisalmi & Varkaus)', [
      ['fi_psv_kota', 'Kuopio, Varkaus, Iisalmi & Siilinjärvi', 62.8924, 27.6770, 'mulus', 'Puijo Tower Kuopio|Varkaus|Iisalmi|Siilinjärvi', 0]
    ]),
    fi_pohjoiskarjala: bangun(P, 'Pohjois-Karjala / Karelia Utara (Joensuu & Lieksa)', [
      ['fi_pkr_kota', 'Joensuu, Lieksa, Nurmes & Kitee', 62.6010, 29.7636, 'mulus', 'Joensuu|Koli National Park|Lieksa|Nurmes', 0]
    ]),
    fi_keskisuomi: bangun(P, 'Keski-Suomi / Finlandia Tengah (Jyväskylä & Jämsä)', [
      ['fi_ksm_kota', 'Jyväskylä, Jämsä, Äänekoski & Keuruu', 62.2426, 25.7473, 'mulus', 'Jyväskylä (Alvar Aalto)|Jämsä|Äänekoski|Keuruu', 0]
    ]),
    fi_etelapohjanmaa: bangun(P, 'Etelä-Pohjanmaa (Seinäjoki & Lapua)', [
      ['fi_epj_kota', 'Seinäjoki, Lapua & Kauhajoki', 62.7903, 22.8403, 'mulus', 'Seinäjoki (Aalto Center)|Lapua|Kauhajoki|Alavus', 0]
    ]),
    fi_pohjanmaa: bangun(P, 'Pohjanmaa / Ostrobothnia (Vaasa & Jakobstad)', [
      ['fi_pj_kota', 'Vaasa, Jakobstad & Korsholm', 63.0951, 21.6165, 'pesisir', 'Vaasa Port (Feri ↔ Umeå Swedia)|Kvarken Archipelago UNESCO|Jakobstad', 0]
    ]),
    fi_keskipohjanmaa: bangun(P, 'Keski-Pohjanmaa (Kokkola & Kannus)', [
      ['fi_kpj_kota', 'Kokkola & Kannus', 63.8385, 23.1307, 'pesisir', 'Kokkola Neristan|Kannus|Kaustinen', 0]
    ]),
    fi_pohjoispohjanmaa: bangun(P, 'Pohjois-Pohjanmaa (Oulu, Raahe & Kuusamo)', [
      ['fi_ppj_kota', 'Oulu, Raahe, Ylivieska & Kuusamo', 65.0121, 25.4651, 'mulus', 'Oulu Market Square|Raahe|Ylivieska|Kuusamo (Ruka)', 0]
    ]),
    fi_kainuu: bangun(P, 'Kainuu (Kajaani & Suomussalmi)', [
      ['fi_kai_kota', 'Kajaani, Sotkamo & Suomussalmi', 64.2222, 27.7278, 'mulus', 'Kajaani|Sotkamo (Vuokatti)|Suomussalmi', 0]
    ]),
    fi_lappi: bangun(P, 'Lappi / Lapland (Rovaniemi, Tornio, Kemi & Inari)', [
      ['fi_lap_kota', 'Rovaniemi, Kemi, Tornio, Sodankylä & Inari', 66.5039, 25.7294, 'gunung', 'Santa Claus Village Rovaniemi|Kemi SnowCastle|Tornio (↔ Haparanda Swedia)|Kilpisjärvi (↔ Tromsø)|Utsjoki (↔ Finnmark)', 0]
    ]),
    fi_ahvenanmaa: bangun(P, 'Ahvenanmaa / Åland (Mariehamn)', [
      ['fi_ald_kota', 'Mariehamn & Eckerö (Kepulauan Åland)', 60.0973, 19.9348, 'pesisir', 'Mariehamn Port (Feri ↔ Turku & Stockholm)|Eckerö|Kastelholm Castle', 1]
    ])
  };
  var A_FI = ['fi_finlandia', 'Finlandia', DATA, null, { fi_hel_kota: ['Islam-talo Helsinki'] }, { luarNegeri: true, negara: 'fi', penduduk: { fi_helsinki: 1760000, fi_varsinaissuomi: 490000, fi_satakunta: 212000, fi_kantahame: 170000, fi_pirkanmaa: 540000, fi_paijathame: 204000, fi_kymenlaakso: 159000, fi_etelakarjala: 125000, fi_etelasavo: 130000, fi_pohjoissavo: 248000, fi_pohjoiskarjala: 162000, fi_keskisuomi: 273000, fi_etelapohjanmaa: 190000, fi_pohjanmaa: 178000, fi_keskipohjanmaa: 68000, fi_pohjoispohjanmaa: 418000, fi_kainuu: 70000, fi_lappi: 176000, fi_ahvenanmaa: 31000 } }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_FI);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_FI); }
})(typeof window !== 'undefined' ? window : this);
