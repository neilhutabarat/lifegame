/* timorleste.js — Data LENGKAP Negara Timor-Leste (14 Munisipiu: 13 Munisipiu + RAEOA Oecusse · 67 Posto Administrativo · Suco utama + GPS + medan).
   Munisipiu = "kabupaten/kota", Posto Administrativo = "kecamatan", Suco = "desa".
   Luar negeri: tersembunyi sampai pemain melintas batas (js/ln_aturan.js) lewat PLBN Motaain, Motamasin, atau Wini.
   Id berawalan tl_. Didaftarkan modular ke window.KK_WILAYAH. */
(function (g) {
  'use strict';

  function bangun(prov, nama, baris) {
    return {
      nama: nama, prov: prov,
      kec: baris.map(function (b) {
        var o = { id: b[0], nama: b[1], lat: b[2], lon: b[3], medan: b[4], desa: b[5].split('|') };
        if (b[6]) o.pulau = true;
        return o;
      })
    };
  }
  var P = 'Timor-Leste';

  var TIMOR_LESTE = {
    /* 1. Munisipiu Dili (Ibu Kota Negara) — 5 Posto Administrativo */
    tl_dili: bangun(P, 'Munisipiu Dili', [
      ['tl_dl_veracruz', 'Vera Cruz', -8.5569, 125.5603, 'kota', 'Caicoli|Colmera|Dare|Lahane Ocidental|Mascarenhas|Motael|Vila Verde'],
      ['tl_dl_nainfeto', 'Nain Feto', -8.5625, 125.5785, 'kota', 'Acadiru Hun|Bemori|Bidau Lecidere|Gricenfor|Lahane Oriental|Santa Cruz'],
      ['tl_dl_cristorei', 'Cristo Rei', -8.5525, 125.6085, 'pantai', 'Ailok|Balibar|Becora|Bidau Santana|Camea|Culu Hun|Hera|Meti Aut'],
      ['tl_dl_domaleixo', 'Dom Aleixo', -8.5545, 125.5345, 'kota', 'Bairro Pite|Bebonuk|Comoro|Fatuhada|Kampung Alor|Madohi|Manleuana'],
      ['tl_dl_metinaro', 'Metinaro', -8.5325, 125.7485, 'pantai', 'Duyung|Mantelolao|Sabuli|Wenunuc']
    ]),

    /* 2. Munisipiu Ataúro (Pulau Ataúro di utara Dili) — 5 Posto/Suco */
    tl_atauro: bangun(P, 'Munisipiu Ataúro', [
      ['tl_at_vila', 'Vila Maumeta', -8.2685, 125.6085, 'pantai', 'Vila Maumeta|Biqueli|Beloi|Macadade|Maquili', 1]
    ]),

    /* 3. Munisipiu Liquiçá — 3 Posto Administrativo */
    tl_liquica: bangun(P, 'Munisipiu Liquiçá', [
      ['tl_lq_liquica', 'Liquiçá', -8.5875, 125.3419, 'pantai', 'Açumano|Darulete|Dato|Hatuquesi|Leoteia|Loidahar|Luculai'],
      ['tl_lq_bazartete', 'Bazartete', -8.6245, 125.3825, 'gunung', 'Fahilebo|Fatumanesi|Lauhata|Leorema|Maumeta|Metagou|Motaulun|Tibar|Ulmera'],
      ['tl_lq_maubara', 'Maubara', -8.6115, 125.2065, 'pantai', 'Gugleur|Guiço|Lissadila|Maubaralissa|Vatuboro|Vatuvou|Vaviquinia']
    ]),

    /* 4. Munisipiu Bobonaro (Maliana · Gerbang PLBN Motaain–Batugade) — 6 Posto Administrativo */
    tl_bobonaro: bangun(P, 'Munisipiu Bobonaro', [
      ['tl_bb_balibo', 'Balibo (Batugade)', -8.9485, 124.9785, 'pantai', 'Batugade|Balibo Vila|Cowa|Leohito|Leolima|Sanirin'],
      ['tl_bb_atabae', 'Atabae', -8.8185, 125.1585, 'pantai', 'Aidabaleten|Atabae|Hataz|Rairobo'],
      ['tl_bb_maliana', 'Maliana', -8.9917, 125.2197, 'kota', 'Holsa|Lahomea|Odomau|Raifun|Ritabou|Saburai|Tapo/Memo'],
      ['tl_bb_cailaco', 'Cailaco', -8.9025, 125.2845, 'gunung', 'Atudara|Dau Udo|Goulolo|Guenu Lai|Manapa|Meligo|Purugoa|Raiheu'],
      ['tl_bb_bobonaro', 'Bobonaro', -9.0315, 125.3245, 'gunung', 'Ai-Assa|Atu-Aben|Bobonaro|Carabau|Colimau|Cota Bo’ot|Ilat-Laun|Leber|Lour|Lourba|Malilait|Molop|Oeleo|Sibuni|Soilesu|Tapo|Tebabui'],
      ['tl_bb_lolotoe', 'Lolotoe', -9.1685, 125.2685, 'gunung', 'Deudet|Gildapil|Guda|Lebos|Lontas|Lupal|Opa']
    ]),

    /* 5. Munisipiu Covalima (Suai · Gerbang PLBN Motamasin–Salele) — 7 Posto Administrativo */
    tl_covalima: bangun(P, 'Munisipiu Covalima', [
      ['tl_cv_tilomar', 'Tilomar (Salele)', -9.3425, 125.1185, 'mulus', 'Beiseuc|Casabauc|Foholulik|Lalawa|Maudemo'],
      ['tl_cv_suai', 'Suai', -9.3085, 125.2585, 'kota', 'Beco|Camenaça|Debos|Labarai|Suai Loro'],
      ['tl_cv_zumalai', 'Zumalai', -9.1585, 125.4585, 'mulus', 'Fatuleto|Lepo|Lour|Mape|Oeleo|Raimea|Tashilin|Ucecai|Zulo'],
      ['tl_cv_fatumasin', 'Fatululik', -9.1885, 125.1385, 'gunung', 'Fatululik|Taroman'],
      ['tl_cv_fatumean', 'Fatumean', -9.2285, 125.0385, 'gunung', 'Belulik Leten|Fatumea|Nanu'],
      ['tl_cv_fohorem', 'Fohorem', -9.2825, 125.0925, 'gunung', 'Dato Rua|Dato Tolu|Fohoren|Lactos'],
      ['tl_cv_maucatar', 'Maucatar', -9.2185, 125.2285, 'gunung', 'Belecasac|Holpilat|Matahai|Ogues']
    ]),

    /* 6. RAEOA Oecusse (Enklave Timor-Leste di NTT · Gerbang PLBN Wini–Sakato) — 4 Posto Administrativo */
    tl_oecusse: bangun(P, 'RAEOA Oecusse (Ambeno)', [
      ['tl_oc_pantemacassar', 'Pante Macassar', -9.2055, 124.3745, 'kota', 'Bobocasse|Costa|Cunha|Lalisuc|Lifau|Naimeco|Nipani|Taiboco', 1],
      ['tl_oc_oesilo', 'Oesilo', -9.3685, 124.3485, 'gunung', 'Bobometo|Usitaqueno|Usitasae', 1],
      ['tl_oc_passabe', 'Passabe', -9.4585, 124.3485, 'gunung', 'Abani|Malelat', 1],
      ['tl_oc_nitibe', 'Nitibe', -9.3185, 124.1685, 'gunung', 'Banafi|Beneufe|Lelaufe|Suniufe|Usitaco', 1]
    ]),

    /* 7. Munisipiu Ermera (Kota Kopi Gleno) — 6 Posto Administrativo */
    tl_ermera: bangun(P, 'Munisipiu Ermera', [
      ['tl_er_ermera', 'Ermera (Gleno)', -8.7235, 125.4365, 'gunung', 'Estado|Humboe|Lauala|Leguimea|Mertuto|Poetete|Ponilala|Raimerhei|Riheu|Talimoro'],
      ['tl_er_railaco', 'Railaco', -8.6725, 125.4265, 'gunung', 'Deleco|Fatuquero|Liho|Matata|Railaco Craic|Railaco Leten|Samalete|Taraco|Tocoluli'],
      ['tl_er_letetoho', 'Letefoho', -8.8345, 125.4265, 'gunung', 'Catrai Craic|Catrai Leten|Ducurai|Eraulo|Goulolo|Hatugau|Haupu|Lauana'],
      ['tl_er_hatolia', 'Hatolia', -8.8125, 125.3185, 'gunung', 'Aculau|Ailelo|Coilate-Letelo|Fatubessi|Fatubolo|Hatolia Vila|Leimea Craic|Leimea Sorin Balu|Lisapat|Manu Sae|Mau-Ubu|Samara|Tata|Urahou'],
      ['tl_er_atsabe', 'Atsabe', -8.9225, 125.3885, 'gunung', 'Atara|Baboi Craic|Baboi Leten|Batu Manu|Lacao|Laubono|Leimea Leten|Malabe|Obulo|Parami|Tiarlelo']
    ]),

    /* 8. Munisipiu Aileu — 4 Posto Administrativo */
    tl_aileu: bangun(P, 'Munisipiu Aileu', [
      ['tl_al_aileu', 'Aileu Vila', -8.7285, 125.5665, 'gunung', 'Aissirimou|Bandudato|Fahiria|Fatubossa|Hoholau|Lahae|Lausi|Liurai|Saboria|Seloi Craic|Seloi Malere'],
      ['tl_al_laulara', 'Laulara', -8.6285, 125.5485, 'gunung', 'Bocoi|Cotolau|Fatisi|Madabeno|Talitu|Tohumeta'],
      ['tl_al_lequidoe', 'Lequidoe', -8.7885, 125.6385, 'gunung', 'Acubilitoho|Bereleu|Betulau|Fahisoi|Faturilau|Manucassa|Namolesso'],
      ['tl_al_remexio', 'Remexio', -8.6585, 125.6685, 'gunung', 'Acumau|Fadabloco|Fahisoi|Faturasa|Hautoho|Maumeta|Liurai|Tulataqueo']
    ]),

    /* 9. Munisipiu Ainaro (Kaki Gunung Tatamailau) — 4 Posto Administrativo */
    tl_ainaro: bangun(P, 'Munisipiu Ainaro', [
      ['tl_an_ainaro', 'Ainaro', -8.9925, 125.5085, 'gunung', 'Ainaro|Cassa|Manutaci|Mau-Nuno|Mau-Ulo|Soro|Suro-Craic'],
      ['tl_an_hatubuilico', 'Hatu-Builico', -8.8885, 125.5185, 'gunung', 'Mauchiga|Mulo|Nuno-Mogue'],
      ['tl_an_hatoudo', 'Hato-Udo', -9.1285, 125.5885, 'pantai', 'Foho-Ai-Lico|Leolima'],
      ['tl_an_maubisse', 'Maubisse', -8.8385, 125.5985, 'gunung', 'Aituto|Edi|Fatubessi|Horai-Quic|Liurai|Manelobas|Manetu|Maubisse|Maulau']
    ]),

    /* 10. Munisipiu Manufahi (Same) — 4 Posto Administrativo */
    tl_manufahi: bangun(P, 'Munisipiu Manufahi', [
      ['tl_mf_same', 'Same', -9.0055, 125.6465, 'gunung', 'Babulo|Betano|Dai-Sua|Grotu|Holassa|Letefoho|Rotuto|Tutuluro'],
      ['tl_mf_alas', 'Alas', -9.0285, 125.7885, 'pantai', 'Aituha|Dotik|Mahaquidan|Taitudac|Uma Berloic'],
      ['tl_mf_fatuberlio', 'Fatuberlio', -8.9685, 125.9285, 'pantai', 'Bubussusso|Caicassa|Clacuc|Fahinehan|Fatucahi'],
      ['tl_mf_turiscai', 'Turiscai', -8.8285, 125.7085, 'gunung', 'Aitemua|Beremana|Caimauc|Fatucalo|Foholau|Lessuata|Liurai|Manumera|Matorec|Mindelo|Orana']
    ]),

    /* 11. Munisipiu Manatuto — 6 Posto Administrativo */
    tl_manatuto: bangun(P, 'Munisipiu Manatuto', [
      ['tl_mt_manatuto', 'Manatuto', -8.5115, 126.0135, 'pantai', 'Ailili|Aiteas|Cribas|Iliheu|Ma’abat|Sau'],
      ['tl_mt_laclo', 'Laclo', -8.5585, 125.9085, 'gunung', 'Hohorai|Lacumesac|Uma Caduac|Uma Naruc'],
      ['tl_mt_laleia', 'Laleia', -8.5425, 126.1685, 'pantai', 'Cairui|Haturalan|Lifau'],
      ['tl_mt_barique', 'Barique', -8.8285, 126.0585, 'pantai', 'Aubeon|Barique|Fatuwaque|Manehat|Uma Boco'],
      ['tl_mt_laclobar', 'Laclubar', -8.7485, 125.9085, 'gunung', 'Batara|Fatumaquerec|Funar|Manelima|Orlalan|Sananain'],
      ['tl_mt_soibada', 'Soibada', -8.8685, 125.9385, 'gunung', 'Fatumaquerec|Leo-Hat|Manlala|Maun-Fahe|Samoro']
    ]),

    /* 12. Munisipiu Baucau (Kota Terbesar Kedua Timor-Leste) — 6 Posto Administrativo */
    tl_baucau: bangun(P, 'Munisipiu Baucau', [
      ['tl_bc_baucau', 'Baucau', -8.4711, 126.4583, 'kota', 'Bahu|Bucoli|Buibau|Buruma|Caibada|Gariuai|Samalari|Seical|Tiricau|Triloca|Uailili'],
      ['tl_bc_laga', 'Laga', -8.4725, 126.5925, 'pantai', 'Atelari|Libagua|Nunira|Saelari|Sagadate|Samalari|Soba|Tequinaumata'],
      ['tl_bc_baguia', 'Baguia', -8.6285, 126.6585, 'gunung', 'Afaloicai|Alaua Craic|Alaua Leten|Defawasi|Hae Coni|Larisula|Lavateri|Osso Huna|Samalari|Uacala'],
      ['tl_bc_quelicai', 'Quelicai', -8.6015, 126.5585, 'gunung', 'Abafala|Abo|Afaca|Baguia|Bualale|Guruça|Lacoliu|Laisorolai de Baixo|Laisorolai de Cima|Lelalai|Letemumo|Macalaco|Maluro|Namanei|Waitame'],
      ['tl_bc_vemasse', 'Vemasse', -8.5085, 126.2085, 'pantai', 'Caicua|Loilubo|Ossoala|Ostico|Uato-Lari|Uaigae|Vemasse'],
      ['tl_bc_venilale', 'Venilale', -8.6425, 126.3785, 'gunung', 'Bado-Ho’o|Baha Mori|Fatulia|Uailaha|Uaioli|Uatu Haco|Uma Ana Ico|Uma Ana Ulo']
    ]),

    /* 13. Munisipiu Viqueque — 5 Posto Administrativo */
    tl_viqueque: bangun(P, 'Munisipiu Viqueque', [
      ['tl_vq_viqueque', 'Viqueque', -8.8595, 126.3645, 'mulus', 'Bahalarauain|Bibileo|Caraubalo|Fatudere|Luca|Maluru|Uai-Mori|Uma Quic|Uma Uain Craic|Uma Uain Leten'],
      ['tl_vq_ossou', 'Ossu', -8.7385, 126.3785, 'gunung', 'Builale|Liaruca|Loi-Huno|Nahareca|Ossorua|Ossu de Cima|Uabubo|Uagia|Uaguia'],
      ['tl_vq_lacuta', 'Lacluta', -8.7985, 126.1385, 'gunung', 'Ahic|Dilor|Laline|Uma Tolu'],
      ['tl_vq_uatulari', 'Uato-Lari', -8.7585, 126.5685, 'pantai', 'Afaloicai|Babulo|Macadique|Matahoi|Uaitame|Vessoru'],
      ['tl_vq_uatucarbau', 'Uatucarbau', -8.7525, 126.6785, 'pantai', 'Afaloicai|Bahatata|Irabin de Baixo|Irabin de Cima|Loi Ulo|Uani Uma']
    ]),

    /* 14. Munisipiu Lautém (Lospalos · Ujung Timur Pulau Timor) — 5 Posto Administrativo */
    tl_lautem: bangun(P, 'Munisipiu Lautém (Lospalos)', [
      ['tl_lt_lospalos', 'Lospalos', -8.5185, 127.0025, 'kota', 'Bauro|Cacavei|Fuiloro|Home|Leuro|Lore I|Lore II|Muapitine|Raca|Souro'],
      ['tl_lt_lautem', 'Lautém', -8.3625, 126.9025, 'pantai', 'Baduro|Com|Daudere|Euquisi|Ililai|Maina I|Maina II|Pairara|Parlamento|Serelau'],
      ['tl_lt_iliomar', 'Iliomar', -8.7085, 126.8285, 'gunung', 'Aelebere|Caenlio|Fuat|Iliomar I|Iliomar II|Tirilolo'],
      ['tl_lt_luro', 'Luro', -8.5485, 126.8385, 'gunung', 'Afabubu|Baricafa|Cotamuto|Lacawa|Luro|Wairoce'],
      ['tl_lt_tutuala', 'Tutuala', -8.3925, 127.2525, 'pantai', 'Mehara|Tutuala']
    ])
  };

  var PENDUDUK_TL = {
    tl_dili: 325000, tl_atauro: 10300, tl_liquica: 83700, tl_bobonaro: 106600,
    tl_covalima: 73900, tl_oecusse: 80700, tl_ermera: 138000, tl_aileu: 54300,
    tl_ainaro: 73100, tl_manufahi: 60600, tl_manatuto: 50900, tl_baucau: 134800,
    tl_viqueque: 80100, tl_lautem: 70000
  };

  var IBADAH_TL = {
    tl_dl_domaleixo: ['Masjid Agung An-Nur Dili (Kampung Alor)'],
    tl_dl_veracruz: ['Katedral Imaculada Conceição Dili'],
    tl_dl_cristorei: ['Cristo Rei de Dili'],
    tl_bc_baucau: ['Masjid Baucau', 'Katedral Santo António Baucau']
  };

  var a = ['timorleste', 'Timor-Leste', TIMOR_LESTE, null, IBADAH_TL, { luarNegeri: true, negara: 'tl', penduduk: PENDUDUK_TL }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
})(typeof window !== 'undefined' ? window : this);
