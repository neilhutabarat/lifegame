/* belanda.js — Peta Wilayah Kerajaan Belanda (Nederland) LENGKAP 12/12 Provinsi.
   Menghubungkan Jerman (Venlo/Oldenzaal/Nieuweschans), Belgia (Antwerp/Maastricht), serta Feri Laut Utara Rotterdam/Hoek van Holland ↔ Inggris. Zona waktu CET (UTC+1). */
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

  var NB = 'Randstad & Belanda Barat (4 Provinsi)';
  var NL_BARAT = {
    nl_amsterdam: bangun(NB, 'North Holland / Noord-Holland (Amsterdam, Schiphol & Zaanse Schans)', [
      ['nl_ams_kota', 'Amsterdam Dam Square, Schiphol, Haarlem & Zaandam', 52.3676, 4.9041, 'kota', 'Dam Square Amsterdam|Blauwe Moskee|Schiphol|Zaanse Schans|Haarlem']
    ]),
    nl_zuidholland: bangun(NB, 'South Holland / Zuid-Holland (Rotterdam Port, Den Haag & Delft)', [
      ['nl_zh_kota', 'Rotterdam Europoort, Den Haag, Leiden & Kinderdijk', 51.9244, 4.4777, 'kota', 'Rotterdam Europoort (↔ Hull UK)|Essalam Mosque|Den Haag|Kinderdijk (UNESCO)|Delft']
    ]),
    nl_utrecht: bangun(NB, 'Utrecht (Dom Tower & Simpang Tol A2/A12)', [
      ['nl_utr_kota', 'Utrecht Centraal, Dom Tower & Amersfoort', 52.0907, 5.1214, 'kota', 'Dom Tower Utrecht|Oudegracht|Amersfoort']
    ]),
    nl_zeeland: bangun(NB, 'Zeeland (Middelburg, Vlissingen & Delta Works)', [
      ['nl_zee_kota', 'Middelburg, Vlissingen & Oosterscheldekering', 51.4988, 3.6109, 'pesisir', 'Delta Works|Middelburg|Vlissingen|Terneuzen (↔ Belgia)']
    ])
  };

  var NT = 'Belanda Timur & Utara (5 Provinsi)';
  var NL_UTARA = {
    nl_flevoland: bangun(NT, 'Flevoland (Almere, Lelystad & Tanggul Markerwaarddijk)', [
      ['nl_fle_kota', 'Almere, Lelystad & Giethoorn Gateway', 52.3508, 5.2647, 'tol', 'Almere|Lelystad|Batavia Stad|Urk']
    ]),
    nl_gelderland: bangun(NT, 'Gelderland (Arnhem, Nijmegen & Hoge Veluwe)', [
      ['nl_gel_kota', 'Arnhem, Nijmegen, Apeldoorn & Zevenaar A12 (↔ Jerman)', 51.9851, 5.8987, 'tol', 'Arnhem|Nijmegen|Hoge Veluwe|Zevenaar A12 (↔ Oberhausen Jerman)']
    ]),
    nl_overijssel: bangun(NT, 'Overijssel (Zwolle, Giethoorn & Enschede ↔ Jerman)', [
      ['nl_ove_kota', 'Zwolle, Giethoorn Venesia Belanda & Enschede A1', 52.5168, 6.0830, 'mulus', 'Giethoorn|Zwolle|Enschede|De Lutte A1 (↔ Osnabrück Jerman)']
    ]),
    nl_drenthe: bangun(NT, 'Drenthe (Assen & Emmen)', [
      ['nl_dre_kota', 'Assen TT Circuit & Emmen', 52.9925, 6.5649, 'mulus', 'TT Circuit Assen|Hunebedden Borger|Emmen']
    ]),
    nl_friesland: bangun(NT, 'Friesland / Fryslân (Leeuwarden & Tanggul Afsluitdijk)', [
      ['nl_fri_kota', 'Leeuwarden, Harlingen & Afsluitdijk', 53.2012, 5.7999, 'pesisir', 'Afsluitdijk|Leeuwarden|Sneek|Harlingen']
    ]),
    nl_groningen: bangun(NT, 'Groningen (Kota Pelajar Utara & Nieuweschans ↔ Bremen)', [
      ['nl_gro_kota', 'Groningen Martinitoren & Bad Nieuweschans A7', 53.2194, 6.5665, 'mulus', 'Martinitoren Groningen|Eemshaven|Bad Nieuweschans A7 (↔ Bremen)']
    ])
  };

  var NS = 'Belanda Selatan (2 Provinsi)';
  var NL_SELATAN = {
    nl_brabant: bangun(NS, 'North Brabant (Eindhoven, Breda, Tilburg & ’s-Hertogenbosch)', [
      ['nl_nbr_kota', 'Eindhoven, Breda, Tilburg & Hazeldonk A16 (↔ Antwerp)', 51.4416, 5.4697, 'kota', 'Eindhoven|Efteling|Breda|Hazeldonk A16 (↔ Antwerp)']
    ]),
    nl_limburg: bangun(NS, 'Limburg (Maastricht, Venlo ↔ Jerman & Vaals Drielandenpunt)', [
      ['nl_lim_kota', 'Maastricht Vrijthof, Venlo A67 & Roermond', 50.8514, 5.6910, 'bukit', 'Maastricht Vrijthof|Drielandenpunt Vaals|Venlo (↔ Düsseldorf)|Roermond']
    ])
  };

  var PENDUDUK_NL = {
    nl_zuidholland: 3840000, nl_amsterdam: 2975000, nl_brabant: 2645000, nl_gelderland: 2145000,
    nl_utrecht: 1395000, nl_overijssel: 1185000, nl_limburg: 1130000, nl_friesland: 660000,
    nl_groningen: 600000, nl_drenthe: 505000, nl_flevoland: 452000, nl_zeeland: 392000
  };
  var IBADAH_NL = {
    nl_ams_kota: ['Blauwe Moskee Amsterdam', 'Fatih Moskee Amsterdam'],
    nl_zh_kota: ['Essalam Mosque Rotterdam']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_NL, { luarNegeri: true, negara: 'nl', penduduk: PENDUDUK_NL }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('nl_barat', 'Belanda Barat: Randstad & Zeeland (4 Provinsi)', NL_BARAT);
  daftar('nl_utara', 'Belanda Timur & Utara (6 Provinsi)', NL_UTARA);
  daftar('nl_selatan', 'Belanda Selatan: Brabant & Limburg (2 Provinsi)', NL_SELATAN);
})(typeof window !== 'undefined' ? window : this);
