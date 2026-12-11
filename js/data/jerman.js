/* jerman.js — Peta Wilayah Republik Federal Jerman (Deutschland) LENGKAP 16/16 Negara Bagian (Bundesländer).
   Menghubungkan Polandia, Ceko, Austria, Swiss, Prancis, Luksemburg, Belgia, Belanda, dan Denmark. Zona waktu CET (UTC+1). */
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

  var JU = 'Jerman Utara & Laut Baltik/Utara (5 Bundesländer)';
  var DE_UTARA = {
    de_berlin: bangun(JU, 'Berlin (Ibu Kota · Brandenburg Gate & Alexanderplatz)', [
      ['de_ber_kota', 'Mitte, Charlottenburg, Kreuzberg & Şehitlik', 52.5200, 13.4050, 'kota', 'Brandenburg Gate|Alexanderplatz|Reichstag|Şehitlik Mosque|Kreuzberg']
    ]),
    de_brandenburg: bangun(JU, 'Brandenburg (Potsdam Sanssouci & Frankfurt Oder ↔ Polandia)', [
      ['de_bra_kota', 'Potsdam, Cottbus & Frankfurt (Oder) A12', 52.3906, 13.0645, 'tol', 'Sanssouci Palace Potsdam|Spreewald|Frankfurt/Oder (↔ Świecko Polandia)']
    ]),
    de_mecklenburg: bangun(JU, 'Mecklenburg-Vorpommern (Pelabuhan Rostock, Schwerin & Rügen)', [
      ['de_mvu_kota', 'Rostock Warnemünde, Schwerin Castle & Pulau Rügen', 54.0924, 12.0991, 'pesisir', 'Schwerin Castle|Rostock Port (↔ Gedser Denmark)|Rügen Chalk Cliffs|Stralsund']
    ]),
    de_schleswig: bangun(JU, 'Schleswig-Holstein (Kiel, Lübeck & Flensburg ↔ Denmark)', [
      ['de_sh_kota', 'Kiel, Lübeck Holstentor & Flensburg A7', 54.3233, 10.1228, 'pesisir', 'Lübeck Old Town (UNESCO)|Kiel Canal|Flensburg A7 (↔ Denmark)|Sylt']
    ]),
    de_hamburg: bangun(JU, 'Hamburg (Pelabuhan Terbesar Jerman & Speicherstadt)', [
      ['de_ham_kota', 'Hamburg Rathaus, Speicherstadt & Elbphilharmonie', 53.5511, 9.9937, 'kota', 'Speicherstadt (UNESCO)|Elbphilharmonie|Port of Hamburg|St. Pauli']
    ])
  };

  var JT = 'Jerman Tengah, Timur & Barat Daya (6 Bundesländer)';
  var DE_TENGAH = {
    de_niedersachsen: bangun(JT, 'Lower Saxony / Niedersachsen (Hanover, Wolfsburg & Osnabrück)', [
      ['de_nds_kota', 'Hanover, Wolfsburg Autostadt & Göttingen', 52.3759, 9.7320, 'tol', 'Hanover Herrenhausen|Wolfsburg VW|Osnabrück|Göttingen']
    ]),
    de_bremen: bangun(JT, 'Bremen & Bremerhaven (Pelabuhan Laut Utara)', [
      ['de_bre_kota', 'Bremen Marktplatz & Bremerhaven Port', 53.0793, 8.8017, 'kota', 'Bremen Town Musicians|Schnoor Quarter|Bremerhaven Port']
    ]),
    de_sachsenanhalt: bangun(JT, 'Saxony-Anhalt (Magdeburg, Halle & Quedlinburg UNESCO)', [
      ['de_sah_kota', 'Magdeburg, Halle & Quedlinburg', 52.1205, 11.6276, 'tol', 'Magdeburg Cathedral|Quedlinburg (UNESCO)|Wittenberg|Brocken Harz']
    ]),
    de_sachsen: bangun(JT, 'Saxony / Sachsen (Dresden Zwinger, Leipzig & Görlitz ↔ Polandia)', [
      ['de_sac_kota', 'Dresden Altstadt, Leipzig & Görlitz A4', 51.0504, 13.7373, 'kota', 'Dresden Frauenkirche & Zwinger|Leipzig Thomaskirche|Saxon Switzerland|Görlitz (↔ Polandia)']
    ]),
    de_thuringen: bangun(JT, 'Thuringia / Thüringen (Erfurt, Weimar & Kastil Wartburg)', [
      ['de_thu_kota', 'Erfurt Krämerbrücke, Weimar & Eisenach Wartburg', 50.9848, 11.0299, 'bukit', 'Erfurt Cathedral|Weimar Bauhaus|Wartburg Castle (UNESCO)|Jena']
    ]),
    de_hessen: bangun(JT, 'Hesse / Hessen (Frankfurt am Main, Wiesbaden & Kassel)', [
      ['de_hes_kota', 'Frankfurt Römerberg, Mainhatten & Wiesbaden', 50.1109, 8.6821, 'kota', 'Frankfurt Main Tower|Römerberg|Frankfurt Airport|Wiesbaden|Kassel']
    ])
  };

  var JS = 'Jerman Barat & Selatan: Rhine–Bavaria (5 Bundesländer)';
  var DE_SELATAN = {
    de_nrw: bangun(JS, 'North Rhine-Westphalia (Cologne, Düsseldorf, Dortmund & Aachen)', [
      ['de_nrw_kota', 'Cologne Cathedral, Düsseldorf, Dortmund & Aachen', 50.9375, 6.9603, 'kota', 'Cologne Cathedral (UNESCO)|Cologne Central Mosque|Düsseldorf Königsallee|Dortmund|Aachen (↔ NL/BE)']
    ]),
    de_rheinland: bangun(JS, 'Rhineland-Palatinate (Mainz, Koblenz & Trier ↔ Luksemburg)', [
      ['de_rlp_kota', 'Mainz, Koblenz Deutsches Eck & Trier', 49.9929, 8.2473, 'bukit', 'Porta Nigra Trier|Koblenz Rhine Gorge (UNESCO)|Mainz|Nürburgring']
    ]),
    de_saarland: bangun(JS, 'Saarland (Saarbrücken ↔ Metz Prancis)', [
      ['de_saa_kota', 'Saarbrücken, Völklingen & Saarschleife', 49.2402, 6.9969, 'tol', 'Saarbrücken|Völklingen Ironworks (UNESCO)|Saarschleife']
    ]),
    de_baden: bangun(JS, 'Baden-Württemberg (Stuttgart, Heidelberg & Black Forest ↔ Swiss/Prancis)', [
      ['de_bw_kota', 'Stuttgart, Heidelberg, Freiburg & Konstanz', 48.7758, 9.1829, 'kota', 'Mercedes & Porsche Museum Stuttgart|Heidelberg Castle|Black Forest Freiburg|Basel Border (↔ Swiss)']
    ]),
    de_munich: bangun(JS, 'Bavaria / Bayern (Munich, Nuremberg & Neuschwanstein ↔ Austria/Ceko)', [
      ['de_muc_kota', 'Marienplatz Munich, Nuremberg & Neuschwanstein', 48.1351, 11.5820, 'kota', 'Marienplatz Munich|Allianz Arena|Neuschwanstein Castle|Nuremberg|Passau (↔ Austria)']
    ])
  };

  var PENDUDUK_DE = {
    de_nrw: 18190000, de_munich: 13430000, de_baden: 11340000, de_niedersachsen: 8160000,
    de_hessen: 6420000, de_rheinland: 4170000, de_sachsen: 4090000, de_berlin: 3780000,
    de_schleswig: 2960000, de_brandenburg: 2580000, de_sachsenanhalt: 2180000, de_thuringen: 2120000,
    de_hamburg: 1910000, de_mecklenburg: 1630000, de_saarland: 995000, de_bremen: 690000
  };
  var IBADAH_DE = {
    de_ber_kota: ['Şehitlik Mosque Berlin', 'Khadija Mosque Berlin', 'Berlin Cathedral'],
    de_nrw_kota: ['Cologne Central Mosque (DITIB)', 'Cologne Cathedral'],
    de_muc_kota: ['Munich Freimann Mosque', 'Frauenkirche Munich']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_DE, { luarNegeri: true, negara: 'de', penduduk: PENDUDUK_DE }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('de_utara', 'Jerman Utara: Berlin & Laut Baltik (5 Bundesländer)', DE_UTARA);
  daftar('de_tengah', 'Jerman Tengah & Timur (6 Bundesländer)', DE_TENGAH);
  daftar('de_selatan', 'Jerman Barat & Selatan: Rhine–Bavaria (5 Bundesländer)', DE_SELATAN);
})(typeof window !== 'undefined' ? window : this);
