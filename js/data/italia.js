/* italia.js — Peta Wilayah Republik Italia LENGKAP 20/20 Region (Regioni).
   Menghubungkan Prancis (Ventimiglia/Mont Blanc), Swiss (Chiasso/Simplon), Austria (Brenner/Tarvisio), Slovenia (Trieste), Vatikan, San Marino, serta Feri Bari/Ancona ↔ Balkan/Yunani & Pozzallo ↔ Malta. Zona waktu CET (UTC+1). */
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

  var IU = 'Italia Utara: Milano–Venice–Turin–Bologna (8 Region)';
  var IT_UTARA = {
    it_milano: bangun(IU, 'Lombardy / Lombardia (Milano, Danau Como & Bergamo)', [
      ['it_mil_kota', 'Duomo di Milano, Navigli, Como & Bergamo', 45.4642, 9.1900, 'kota', 'Duomo di Milano|Moschea di Segrate|Lake Como|Bergamo Città Alta']
    ]),
    it_piedmont: bangun(IU, 'Piedmont / Piemonte (Turin, Alba & Terowongan Fréjus ↔ Prancis)', [
      ['it_pie_kota', 'Turin Mole Antonelliana, Langhe & Bardonecchia', 45.0703, 7.6869, 'kota', 'Turin Piazza Castello|Egyptian Museum|Barolo Langhe|Fréjus Tunnel (↔ Prancis)']
    ]),
    it_aosta: bangun(IU, 'Aosta Valley / Valle d\'Aosta (Terowongan Mont Blanc ↔ Prancis)', [
      ['it_aos_kota', 'Aosta Roman Ruins & Courmayeur Mont Blanc', 45.7372, 7.3206, 'gunung', 'Aosta Valley|Courmayeur Mont Blanc (↔ Prancis)|Matterhorn Cervinia']
    ]),
    it_liguria: bangun(IU, 'Liguria (Pelabuhan Genoa, Cinque Terre & Ventimiglia ↔ Prancis)', [
      ['it_lig_kota', 'Genoa Port, Portofino, Cinque Terre & Ventimiglia', 44.4056, 8.9463, 'pesisir', 'Genoa Old Port|Cinque Terre (UNESCO)|Portofino|Ventimiglia (↔ Monako/Prancis)']
    ]),
    it_veneto: bangun(IU, 'Veneto (Venesia Piazza San Marco, Verona & Dolomites)', [
      ['it_ven_kota', 'Venice San Marco, Verona Arena & Padua', 45.4408, 12.3155, 'kota', 'Piazza San Marco Venice|Rialto Bridge|Verona Arena|Cortina Dolomites']
    ]),
    it_trentino: bangun(IU, 'Trentino-Alto Adige (Bolzano, Trento & Brenner Pass ↔ Austria)', [
      ['it_tre_kota', 'Bolzano, Trento, Dolomites & Brenner A22', 46.4983, 11.3548, 'gunung', 'Seceda Dolomites|Bolzano|Trento|Brenner Pass A22 (↔ Austria)']
    ]),
    it_friuli: bangun(IU, 'Friuli-Venezia Giulia (Pelabuhan Trieste & Fernetti ↔ Slovenia)', [
      ['it_fri_kota', 'Trieste Piazza Unità, Udine & Tarvisio', 45.6495, 13.7768, 'pesisir', 'Trieste Piazza Unità|Miramare Castle|Fernetti (↔ Slovenia)|Tarvisio (↔ Austria)']
    ]),
    it_emilia: bangun(IU, 'Emilia-Romagna (Bologna, Modena Ferrari & Rimini ↔ San Marino)', [
      ['it_emi_kota', 'Bologna, Modena, Parma & Rimini Adriatik', 44.4949, 11.3426, 'kota', 'Bologna Two Towers|Modena Ferrari|Ravenna Mosaics|Rimini (↔ San Marino)']
    ])
  };

  var IT = 'Italia Tengah: Roma–Florence–Pisa–Ancona (4 Region)';
  var IT_TENGAH = {
    it_roma: bangun(IT, 'Lazio (Ibu Kota Roma · Colosseum, Trevi & Masjid Agung Roma)', [
      ['it_rom_kota', 'Colosseum Roma, Trastevere, Civitavecchia & Fiumicino', 41.9028, 12.4964, 'kota', 'Colosseum|Fontana di Trevi|Pantheon|Mosque of Rome|Civitavecchia Port']
    ]),
    it_toscana: bangun(IT, 'Tuscany / Toscana (Florence Duomo, Menara Pisa & Siena)', [
      ['it_tos_kota', 'Florence, Pisa Leaning Tower, Siena & Livorno', 43.7696, 11.2558, 'kota', 'Florence Duomo|Uffizi|Leaning Tower of Pisa|Siena Piazza del Campo']
    ]),
    it_umbria: bangun(IT, 'Umbria (Perugia & Basilika Assisi UNESCO)', [
      ['it_umb_kota', 'Perugia, Assisi & Air Terjun Marmore', 43.1107, 12.3908, 'bukit', 'Assisi Basilica (UNESCO)|Perugia|Orvieto|Marmore Falls']
    ]),
    it_marche: bangun(IT, 'Marche (Pelabuhan Ancona ↔ Kroasia/Yunani & Urbino)', [
      ['it_mar_kota', 'Ancona Ferry Port, Urbino & Riviera Conero', 43.6158, 13.5189, 'pesisir', 'Ancona Port (↔ Split/Patras)|Urbino (UNESCO)|Conero']
    ])
  };

  var IS = 'Italia Selatan & Kepulauan: Naples–Bari–Sisilia–Sardinia (8 Region)';
  var IT_SELATAN = {
    it_abruzzo: bangun(IS, 'Abruzzo (L\'Aquila & Gran Sasso Apennines)', [
      ['it_abr_kota', 'L\'Aquila, Pescara & Gran Sasso', 42.3498, 13.3995, 'gunung', 'Gran Sasso|Pescara|L\'Aquila|Sulmona']
    ]),
    it_molise: bangun(IS, 'Molise (Campobasso & Termoli)', [
      ['it_mol_kota', 'Campobasso & Pelabuhan Termoli', 41.5603, 14.6627, 'bukit', 'Campobasso Monforte|Termoli Adriatik|Isernia']
    ]),
    it_campania: bangun(IS, 'Campania (Naples, Pompeii, Positano Amalfi & Capri)', [
      ['it_cam_kota', 'Naples, Pompeii UNESCO, Amalfi Coast & Sorrento', 40.8518, 14.2681, 'pesisir', 'Naples Piazza del Plebiscito|Pompeii (UNESCO)|Positano Amalfi|Capri Island']
    ]),
    it_puglia: bangun(IS, 'Apulia / Puglia (Pelabuhan Bari ↔ Albania/Yunani, Alberobello & Lecce)', [
      ['it_pug_kota', 'Bari Port, Alberobello Trulli, Brindisi & Lecce', 41.1171, 16.8719, 'pesisir', 'Bari Port (↔ Durrës/Patras)|Alberobello (UNESCO)|Lecce|Polignano a Mare']
    ]),
    it_basilicata: bangun(IS, 'Basilicata (Kota Batu Sassi di Matera UNESCO)', [
      ['it_bas_kota', 'Matera Sassi & Potenza', 40.6664, 16.6043, 'bukit', 'Sassi di Matera (UNESCO)|Potenza|Maratea']
    ]),
    it_calabria: bangun(IS, 'Calabria (Reggio Calabria & Feri Selat Messina ↔ Sisilia)', [
      ['it_cal_kota', 'Reggio Calabria, Tropea & Villa San Giovanni Ferry', 38.1113, 15.6473, 'pesisir', 'Villa San Giovanni Ferry (↔ Sisilia)|Tropea|Reggio Calabria']
    ]),
    it_sisilia: bangun(IS, 'Sicily / Sicilia (Palermo, Catania Gunung Etna & Pozzallo ↔ Malta)', [
      ['it_rom_sisilia', 'Palermo, Catania Etna, Taormina & Pozzallo Port', 38.1157, 13.3615, 'pesisir', 'Palermo|Catania|Mount Etna|Taormina|Pozzallo Port (↔ Malta)', 1]
    ]),
    it_sardinia: bangun(IS, 'Sardinia / Sardegna (Cagliari, Costa Smeralda & Olbia Port)', [
      ['it_sar_kota', 'Cagliari, Olbia Port, Alghero & Costa Smeralda', 39.2238, 9.1217, 'pesisir', 'Cagliari Bastione|Olbia Port (↔ Civitavecchia/Genoa)|Costa Smeralda|Alghero', 1]
    ])
  };

  var PENDUDUK_IT = {
    it_milano: 10010000, it_roma: 5720000, it_campania: 5590000, it_veneto: 4850000,
    it_sisilia: 4800000, it_emilia: 4450000, it_piedmont: 4250000, it_puglia: 3900000,
    it_toscana: 3660000, it_calabria: 1840000, it_sardinia: 1570000, it_liguria: 1510000,
    it_marche: 1480000, it_abruzzo: 1270000, it_friuli: 1195000, it_trentino: 1080000,
    it_umbria: 855000, it_basilicata: 536000, it_molise: 290000, it_aosta: 123000
  };
  var IBADAH_IT = {
    it_rom_kota: ['Mosque of Rome (Grande Moschea di Roma)', 'Basilica of St. John Lateran'],
    it_mil_kota: ['Moschea di Segrate Milano', 'Duomo di Milano']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_IT, { luarNegeri: true, negara: 'it', penduduk: PENDUDUK_IT }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('it_utara', 'Italia Utara (8 Region)', IT_UTARA);
  daftar('it_tengah', 'Italia Tengah (4 Region)', IT_TENGAH);
  daftar('it_selatan', 'Italia Selatan & Kepulauan (8 Region)', IT_SELATAN);
})(typeof window !== 'undefined' ? window : this);
