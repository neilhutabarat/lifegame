/* swiss.js — Peta Wilayah Konfederasi Swiss (Schweiz / Suisse / Svizzera) LENGKAP 26/26 Kanton.
   Menghubungkan Jerman (Basel/Schaffhausen), Austria (St. Margrethen), Liechtenstein (Sargans), Italia (Chiasso/Simplon/Grand St. Bernard), dan Prancis (Geneva/Vallorbe). Zona waktu CET (UTC+1). */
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

  var SU = 'Swiss Utara & Timur: Zürich–Basel–St. Gallen (11 Kanton)';
  var CH_UTARA = {
    ch_zurich: bangun(SU, 'Zürich (Bahnhofstrasse, Danau Zürich & Winterthur)', [
      ['ch_zrh_kota', 'Zürich Old Town, Bahnhofstrasse & Winterthur', 47.3769, 8.5417, 'kota', 'Bahnhofstrasse|Lake Zürich|Grossmünster|Mahmood Mosque Zürich']
    ]),
    ch_aargau: bangun(SU, 'Aargau (Aarau & Baden)', [
      ['ch_aag_kota', 'Aarau, Baden & Kastil Habsburg', 47.3925, 8.0442, 'tol', 'Aarau Old Town|Habsburg Castle|Baden Thermal']
    ]),
    ch_basel_stadt: bangun(SU, 'Basel-Stadt (Pertemuan Swiss–Jerman–Prancis)', [
      ['ch_bs_kota', 'Basel Münster, Sungai Rhine & Dreiländereck', 47.5596, 7.5886, 'kota', 'Basel Münster|Dreiländereck (CH–DE–FR)|Kunstmuseum Basel']
    ]),
    ch_basel_land: bangun(SU, 'Basel-Landschaft (Liestal & Augst)', [
      ['ch_bl_kota', 'Liestal & Kota Romawi Augusta Raurica', 47.4840, 7.7347, 'tol', 'Augusta Raurica|Liestal|Arlesheim']
    ]),
    ch_solothurn: bangun(SU, 'Solothurn (Olten & Kota Barok Solothurn)', [
      ['ch_sol_kota', 'Solothurn & Olten Rail Hub', 47.2088, 7.5323, 'tol', 'Solothurn St. Ursus|Olten|Balsthal']
    ]),
    ch_schaffhausen: bangun(SU, 'Schaffhausen (Air Terjun Rhine Falls)', [
      ['ch_sh_kota', 'Schaffhausen, Munot & Rhine Falls', 47.6959, 8.6380, 'bukit', 'Rhine Falls (Rheinfall)|Munot Fortress|Stein am Rhein']
    ]),
    ch_thurgau: bangun(SU, 'Thurgau (Frauenfeld & Danau Constance)', [
      ['ch_tg_kota', 'Frauenfeld, Kreuzlingen & Romanshorn', 47.5536, 8.8989, 'mulus', 'Kreuzlingen Bodensee|Frauenfeld Castle|Arenenberg']
    ]),
    ch_stgallen: bangun(SU, 'St. Gallen (Biara St. Gallen UNESCO & Sargans)', [
      ['ch_sg_kota', 'St. Gallen Abbey, Rapperswil & St. Margrethen', 47.4245, 9.3767, 'kota', 'Abbey of St. Gall (UNESCO)|Sargans (↔ Liechtenstein)|St. Margrethen (↔ Austria)']
    ]),
    ch_appenzell_ar: bangun(SU, 'Appenzell Ausserrhoden (Herisau)', [
      ['ch_ar_kota', 'Herisau & Pegunungan Alpstein', 47.3860, 9.2792, 'gunung', 'Herisau|Urnäsch|Heiden']
    ]),
    ch_appenzell_ai: bangun(SU, 'Appenzell Innerrhoden (Appenzell & Säntis)', [
      ['ch_ai_kota', 'Appenzell Village & Puncak Säntis', 47.3312, 9.4098, 'gunung', 'Appenzell Village|Seealpsee|Säntis Cable Car']
    ]),
    ch_glarus: bangun(SU, 'Glarus (Lembah Linth & Klöntalersee)', [
      ['ch_gl_kota', 'Glarus, Klöntalersee & Braunwald', 47.0406, 9.0680, 'gunung', 'Klöntalersee|Glarus|Elm']
    ])
  };

  var ST = 'Swiss Tengah: Bern–Lucerne–Gotthard (8 Kanton)';
  var CH_TENGAH = {
    ch_bern: bangun(ST, 'Bern (Ibu Kota Federal · Zytglogge, Interlaken & Jungfrau)', [
      ['ch_be_kota', 'Bern Old City UNESCO, Interlaken & Grindelwald', 46.9480, 7.4474, 'gunung', 'Bern Zytglogge (UNESCO)|Interlaken|Grindelwald|Jungfraujoch|Lauterbrunnen']
    ]),
    ch_luzern: bangun(ST, 'Lucerne / Luzern (Chapel Bridge & Gunung Pilatus)', [
      ['ch_lu_kota', 'Lucerne Kapellbrücke & Mount Pilatus', 47.0502, 8.3093, 'gunung', 'Chapel Bridge (Kapellbrücke)|Lion Monument|Mt. Pilatus']
    ]),
    ch_zug: bangun(ST, 'Zug (Danau Zug & Kota Finansial)', [
      ['ch_zg_kota', 'Zug Old Town & Zugerberg', 47.1662, 8.5155, 'kota', 'Zug Zytturm|Lake Zug|Baar']
    ]),
    ch_schwyz: bangun(ST, 'Schwyz (Rigi & Biara Einsiedeln)', [
      ['ch_sz_kota', 'Schwyz, Einsiedeln & Mount Rigi', 47.0207, 8.6541, 'gunung', 'Einsiedeln Abbey|Mount Rigi|Brunnen']
    ]),
    ch_uri: bangun(ST, 'Uri (Altdorf & Terowongan Gotthard Utara)', [
      ['ch_ur_kota', 'Altdorf, Andermatt & Gotthard Base Tunnel', 46.8804, 8.6444, 'gunung', 'Altdorf William Tell|Andermatt|Gotthard Pass']
    ]),
    ch_obwalden: bangun(ST, 'Obwalden (Sarnen & Gunung Titlis Engelberg)', [
      ['ch_ow_kota', 'Sarnen & Engelberg Mount Titlis', 46.8961, 8.2457, 'gunung', 'Engelberg Titlis|Sarnen|Lungern']
    ]),
    ch_nidwalden: bangun(ST, 'Nidwalden (Stans & Danau Lucerne)', [
      ['ch_nw_kota', 'Stans, Stanserhorn & Buochs', 46.9570, 8.3661, 'gunung', 'Stanserhorn CabriO|Stans|Bürgenstock']
    ]),
    ch_graubunden: bangun(ST, 'Graubünden / Grisons (Chur, Davos, St. Moritz & Bernina)', [
      ['ch_gr_kota', 'Chur, Davos, St. Moritz & Landwasser Viaduct', 46.8508, 9.5320, 'gunung', 'St. Moritz|Davos|Chur|Bernina Express (UNESCO)']
    ])
  };

  var SB = 'Swiss Barat & Selatan: Geneva–Valais–Ticino (7 Kanton)';
  var CH_BARAT = {
    ch_geneve: bangun(SB, 'Geneva / Genève (Jet d\'Eau, Markas PBB & Perbatasan Prancis)', [
      ['ch_ge_kota', 'Geneva Old Town, PBB, CERN & Bardonnex (↔ Prancis)', 46.2044, 6.1432, 'kota', 'Jet d\'Eau|United Nations Palais|CERN|Geneva Mosque|Bardonnex (↔ Prancis)']
    ]),
    ch_vaud: bangun(SB, 'Vaud (Lausanne, Montreux Chillon & Vallorbe ↔ Prancis)', [
      ['ch_vd_kota', 'Lausanne Ouchy, Montreux & Lavaux UNESCO', 46.5197, 6.6323, 'kota', 'Olympic Museum Lausanne|Château de Chillon Montreux|Lavaux Vineyards|Vallorbe (↔ Prancis)']
    ]),
    ch_fribourg: bangun(SB, 'Fribourg (Kota Tua & Desa Keju Gruyères)', [
      ['ch_fr_kota', 'Fribourg Old Town & Gruyères Castle', 46.8065, 7.1620, 'bukit', 'Gruyères Castle|Fribourg Cathedral|Murten']
    ]),
    ch_neuchatel: bangun(SB, 'Neuchâtel (Danau Neuchâtel & La Chaux-de-Fonds)', [
      ['ch_ne_kota', 'Neuchâtel Castle & Creux du Van', 46.9900, 6.9293, 'bukit', 'Neuchâtel Castle|Creux du Van|La Chaux-de-Fonds (UNESCO)']
    ]),
    ch_jura: bangun(SB, 'Jura (Delémont & Porrentruy)', [
      ['ch_ju_kota', 'Delémont, St-Ursanne & Porrentruy', 47.3648, 7.3445, 'bukit', 'St-Ursanne|Delémont|Porrentruy']
    ]),
    ch_valais: bangun(SB, 'Valais / Wallis (Zermatt Matterhorn, Sion & Simplon ↔ Italia)', [
      ['ch_vs_kota', 'Sion, Zermatt Matterhorn & Brig Simplon Pass', 46.2331, 7.3606, 'gunung', 'Zermatt & Matterhorn|Aletsch Glacier (UNESCO)|Sion Castles|Simplon Pass (↔ Italia)']
    ]),
    ch_ticino: bangun(SB, 'Ticino (Lugano, Bellinzona UNESCO & Chiasso ↔ Milano Italia)', [
      ['ch_ti_kota', 'Lugano, Bellinzona Castles, Locarno & Chiasso A2', 46.0037, 8.9511, 'gunung', 'Lake Lugano|Bellinzona Three Castles (UNESCO)|Locarno|Chiasso A2 (↔ Milano)']
    ])
  };

  var PENDUDUK_CH = {
    ch_zurich: 1605000, ch_bern: 1063000, ch_vaud: 845000, ch_aargau: 726000, ch_stgallen: 535000,
    ch_geneve: 524000, ch_luzern: 432000, ch_valais: 365000, ch_ticino: 357000, ch_fribourg: 341000,
    ch_basel_land: 298000, ch_thurgau: 295000, ch_solothurn: 286000, ch_graubunden: 204000, ch_basel_stadt: 200000,
    ch_neuchatel: 178000, ch_schwyz: 167000, ch_zug: 132000, ch_schaffhausen: 87000, ch_jura: 74000,
    ch_appenzell_ar: 56000, ch_nidwalden: 45000, ch_glarus: 42000, ch_obwalden: 39000, ch_uri: 37000, ch_appenzell_ai: 16500
  };
  var IBADAH_CH = {
    ch_zrh_kota: ['Mahmood Mosque Zürich', 'Grossmünster Zürich'],
    ch_ge_kota: ['Geneva Mosque (Petit-Saconnex)', 'St. Pierre Cathedral Geneva']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_CH, { luarNegeri: true, negara: 'ch', penduduk: PENDUDUK_CH }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('ch_utara', 'Swiss Utara & Timur (11 Kanton)', CH_UTARA);
  daftar('ch_tengah', 'Swiss Tengah: Bern, Lucerne & Alpen (8 Kanton)', CH_TENGAH);
  daftar('ch_barat', 'Swiss Barat & Selatan: Geneva, Valais & Ticino (7 Kanton)', CH_BARAT);
})(typeof window !== 'undefined' ? window : this);
