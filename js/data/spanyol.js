/* spanyol.js — Peta Wilayah Kerajaan Spanyol (España) LENGKAP 19/19 Wilayah Tingkat-1 (17 Comunidades Autónomas + 2 Kota Otonom Ceuta & Melilla).
   Menghubungkan Prancis (Irún/Le Perthus), Andorra (La Seu d'Urgell), dan Portugal (Badajoz/Vigo/Huelva). Zona waktu CET (UTC+1) / WET (Canary). */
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

  var SU = 'Spanyol Utara & Pirenia (7 Komunitas Otonom)';
  var ES_UTARA = {
    es_galicia: bangun(SU, 'Galicia (Santiago de Compostela UNESCO, Vigo & A Coruña)', [
      ['es_gal_kota', 'Santiago de Compostela, A Coruña & Vigo (↔ Porto Portugal)', 42.8782, -8.5448, 'pesisir', 'Santiago Cathedral (UNESCO)|Tower of Hercules A Coruña|Vigo Port|Tui (↔ Portugal)']
    ]),
    es_asturias: bangun(SU, 'Asturias (Oviedo, Gijón & Picos de Europa)', [
      ['es_ast_kota', 'Oviedo, Gijón & Covadonga Picos de Europa', 43.3614, -5.8593, 'gunung', 'Oviedo Old Town|Picos de Europa|Gijón|Cangas de Onís']
    ]),
    es_cantabria: bangun(SU, 'Cantabria (Santander Port ↔ UK & Gua Altamira)', [
      ['es_cnt_kota', 'Santander Ferry Port, Santillana del Mar & Altamira', 43.4623, -3.8099, 'pesisir', 'Santander Port (↔ Portsmouth UK)|Palacio de la Magdalena|Altamira (UNESCO)']
    ]),
    es_paisvasco: bangun(SU, 'Basque Country / País Vasco (Bilbao Guggenheim, San Sebastián & Irún ↔ Prancis)', [
      ['es_pva_kota', 'Bilbao, San Sebastián La Concha & Irún (↔ Hendaye Prancis)', 43.2630, -2.9350, 'pesisir', 'Guggenheim Bilbao|San Sebastián La Concha|Gaztelugatxe|Irún AP-8 (↔ Prancis)']
    ]),
    es_navarra: bangun(SU, 'Navarre / Navarra (Pamplona & Bardenas Reales)', [
      ['es_nav_kota', 'Pamplona, Olite & Gurun Bardenas Reales', 42.8125, -1.6458, 'bukit', 'Pamplona Plaza del Castillo|Olite Royal Palace|Bardenas Reales']
    ]),
    es_larioja: bangun(SU, 'La Rioja (Logroño & Haro)', [
      ['es_rio_kota', 'Logroño, Haro & San Millán (UNESCO)', 42.4627, -2.4450, 'mulus', 'Logroño Calle Laurel|San Millán Yuso (UNESCO)|Haro']
    ]),
    es_aragon: bangun(SU, 'Aragon (Zaragoza Basílica del Pilar & Pirenia Ordesa)', [
      ['es_ara_kota', 'Zaragoza, Huesca & Teruel Mudéjar', 41.6488, -0.8891, 'kota', 'Basílica del Pilar Zaragoza|Aljafería Palace|Ordesa Pyrenees|Teruel']
    ])
  };

  var ST = 'Spanyol Tengah & Mediterania Timur (6 Komunitas Otonom)';
  var ES_TENGAH = {
    es_madrid: bangun(ST, 'Community of Madrid (Ibu Kota Madrid · Prado, Bernabéu & M-30 Mosque)', [
      ['es_mad_kota', 'Madrid Sol, Retiro, Santiago Bernabéu & Toledo Hwy', 40.4168, -3.7038, 'kota', 'Puerta del Sol|Prado Museum|Royal Palace Madrid|M-30 Mosque|El Escorial']
    ]),
    es_castillaleon: bangun(ST, 'Castile and León (Salamanca, Segovia Aqueduct, Ávila & Burgos)', [
      ['es_cle_kota', 'Segovia, Salamanca, Burgos Cathedral & León', 41.6523, -4.7245, 'kota', 'Segovia Aqueduct (UNESCO)|Salamanca Plaza Mayor|Burgos Cathedral|Ávila Walls']
    ]),
    es_castillamancha: bangun(ST, 'Castilla–La Mancha (Toledo Kota Tiga Budaya, Cuenca & Consuegra)', [
      ['es_cma_kota', 'Toledo, Cuenca Hanging Houses & Windmills Consuegra', 39.8628, -4.0273, 'kota', 'Toledo Alcázar (UNESCO)|Cuenca Hanging Houses|Consuegra Windmills|Albacete']
    ]),
    es_extremadura: bangun(ST, 'Extremadura (Mérida Romawi UNESCO, Cáceres & Badajoz ↔ Portugal)', [
      ['es_ext_kota', 'Mérida, Cáceres & Badajoz A-5 (↔ Elvas Portugal)', 38.9161, -6.3437, 'mulus', 'Mérida Roman Theatre (UNESCO)|Cáceres Old Town|Badajoz (↔ Portugal)']
    ]),
    es_catalonia: bangun(ST, 'Catalonia (Barcelona Sagrada Família, Girona & Le Perthus ↔ Prancis)', [
      ['es_cat_kota', 'Barcelona, Montserrat, Tarragona & Le Perthus AP-7', 41.3874, 2.1686, 'pesisir', 'Sagrada Família|Las Ramblas|Park Güell|Port of Barcelona|Le Perthus (↔ Prancis)']
    ]),
    es_valencia: bangun(ST, 'Valencian Community (Valencia City of Arts, Alicante & Benidorm)', [
      ['es_val_kota', 'Valencia, Alicante Santa Bárbara & Peñíscola', 39.4699, -0.3763, 'pesisir', 'City of Arts Valencia|Valencia Cathedral|Alicante Castle|Benidorm']
    ])
  };

  var SS = 'Spanyol Selatan, Kepulauan & Kota Otonom (6 Wilayah)';
  var ES_SELATAN = {
    es_murcia: bangun(SS, 'Region of Murcia (Murcia & Pelabuhan Cartagena)', [
      ['es_mur_kota', 'Murcia Cathedral, Cartagena & La Manga', 37.9922, -1.1307, 'pesisir', 'Murcia Cathedral|Cartagena Roman Theatre|La Manga Mar Menor']
    ]),
    es_sevilla: bangun(SS, 'Andalusia (Sevilla, Granada Alhambra, Córdoba Mezquita & Málaga)', [
      ['es_svq_kota', 'Sevilla, Córdoba, Granada Alhambra, Málaga & Algeciras', 37.3891, -5.9845, 'kota', 'Sevilla Alcázar|Mezquita Córdoba|Alhambra Granada|Great Mosque of Granada|Málaga|Algeciras Port']
    ]),
    es_baleares: bangun(SS, 'Balearic Islands / Islas Baleares (Palma de Mallorca & Ibiza)', [
      ['es_bal_kota', 'Palma de Mallorca Cathedral, Ibiza & Menorca', 39.5696, 2.6502, 'pesisir', 'Palma Cathedral|Port de Palma (↔ Barcelona/Valencia)|Ibiza Dalt Vila|Menorca', 1]
    ]),
    es_canarias: bangun(SS, 'Canary Islands / Islas Canarias (Tenerife Teide & Gran Canaria)', [
      ['es_can_kota', 'Las Palmas Gran Canaria, Santa Cruz de Tenerife & Mt. Teide', 28.4636, -16.2518, 'pesisir', 'Mount Teide (UNESCO)|Las Palmas Canteras|Maspalomas|Lanzarote Timanfaya', 1]
    ]),
    es_ceuta: bangun(SS, 'Ceuta [Kota Otonom] (Selat Gibraltar ↔ Algeciras)', [
      ['es_ceu_kota', 'Ceuta Port, Murallas Reales & Monte Hacho', 35.8894, -5.3213, 'pesisir', 'Ceuta Ferry Port (↔ Algeciras)|Murallas Reales|Monte Hacho', 1]
    ]),
    es_melilla: bangun(SS, 'Melilla [Kota Otonom] (Benteng Melilla la Vieja ↔ Málaga)', [
      ['es_mel_kota', 'Melilla la Vieja & Pelabuhan Feri ↔ Málaga/Almería', 35.2923, -2.9381, 'pesisir', 'Melilla la Vieja|Melilla Port (↔ Málaga)|Plaza de España', 1]
    ])
  };

  var PENDUDUK_ES = {
    es_sevilla: 8620000, es_catalonia: 8010000, es_madrid: 7005000, es_valencia: 5310000,
    es_galicia: 2705000, es_castillaleon: 2390000, es_paisvasco: 2225000, es_canarias: 2235000,
    es_castillamancha: 2100000, es_murcia: 1570000, es_aragon: 1345000, es_baleares: 1230000,
    es_extremadura: 1055000, es_asturias: 1010000, es_navarra: 678000, es_cantabria: 590000,
    es_larioja: 324000, es_melilla: 86000, es_ceuta: 83000
  };
  var IBADAH_ES = {
    es_mad_kota: ['Islamic Cultural Center Madrid (M-30)', 'Almudena Cathedral Madrid'],
    es_svq_kota: ['Great Mosque of Granada', 'Mezquita-Catedral Córdoba', 'Seville Cathedral'],
    es_cat_kota: ['Sagrada Família Barcelona']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_ES, { luarNegeri: true, negara: 'es', penduduk: PENDUDUK_ES }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('es_utara', 'Spanyol Utara & Pirenia (7 Komunitas)', ES_UTARA);
  daftar('es_tengah', 'Spanyol Tengah & Mediterania (6 Komunitas)', ES_TENGAH);
  daftar('es_selatan', 'Andalusia, Kepulauan & Kota Otonom (6 Wilayah)', ES_SELATAN);
})(typeof window !== 'undefined' ? window : this);
