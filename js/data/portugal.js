/* portugal.js — Peta Wilayah Republik Portugal LENGKAP 20/20 Wilayah Tingkat-1 (18 Distrik Daratan + Region Otonom Azores & Madeira).
   Menghubungkan Spanyol (Vigo/Valença, Badajoz/Elvas, Huelva/Ayamonte) di ujung barat Benua Eropa. Zona waktu WET (UTC+0). */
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

  var PU = 'Portugal Utara: Porto–Minho–Douro (6 Distrik)';
  var PT_UTARA = {
    pt_porto: bangun(PU, 'Porto (Jembatan Dom Luís I, Ribeira UNESCO & Gaia)', [
      ['pt_opo_kota', 'Porto Ribeira, Clérigos & Vila Nova de Gaia', 41.1579, -8.6291, 'pesisir', 'Ribeira Porto (UNESCO)|Dom Luís I Bridge|Livraria Lello|Vila Nova de Gaia']
    ]),
    pt_braga: bangun(PU, 'Braga (Bom Jesus do Monte UNESCO & Guimarães)', [
      ['pt_bra_kota', 'Braga Bom Jesus & Guimarães Castle', 41.5454, -8.4265, 'bukit', 'Bom Jesus do Monte (UNESCO)|Guimarães Castle|Braga Cathedral']
    ]),
    pt_viana: bangun(PU, 'Viana do Castelo (Valença ↔ Vigo Spanyol)', [
      ['pt_via_kota', 'Viana do Castelo, Ponte de Lima & Valença A3', 41.6918, -8.8344, 'pesisir', 'Santa Luzia Sanctuary|Ponte de Lima|Valença Fortress (↔ Galicia Spanyol)']
    ]),
    pt_vilareal: bangun(PU, 'Vila Real (Lembah Anggur Douro UNESCO & Chaves)', [
      ['pt_vre_kota', 'Vila Real, Peso da Régua & Chaves', 41.3006, -7.7441, 'gunung', 'Douro Valley (UNESCO)|Mateus Palace|Chaves Roman Bridge']
    ]),
    pt_braganca: bangun(PU, 'Bragança (Taman Alam Montesinho ↔ Zamora Spanyol)', [
      ['pt_bgc_kota', 'Bragança Citadel & Miranda do Douro', 41.8061, -6.7567, 'gunung', 'Bragança Castle|Montesinho Park|Miranda do Douro']
    ]),
    pt_aveiro: bangun(PU, 'Aveiro (Kanal Moliceiros & Costa Nova)', [
      ['pt_ave_kota', 'Aveiro Canals, Costa Nova & Águeda', 40.6405, -8.6538, 'pesisir', 'Aveiro Canals|Costa Nova Striped Houses|Águeda']
    ])
  };

  var PT = 'Portugal Tengah & Lisbon (7 Distrik)';
  var PT_TENGAH = {
    pt_viseu: bangun(PT, 'Viseu (Lembah Dão)', [
      ['pt_vis_kota', 'Viseu Old Town & Lamego', 40.6566, -7.9125, 'bukit', 'Viseu Cathedral|Lamego Sanctuary|Serra do Caramulo']
    ]),
    pt_guarda: bangun(PT, 'Guarda (Serra da Estrela & Vilar Formoso ↔ Salamanca Spanyol)', [
      ['pt_gua_kota', 'Guarda, Serra da Estrela & Vilar Formoso A25', 40.5373, -7.2658, 'gunung', 'Serra da Estrela Torre|Guarda Cathedral|Vilar Formoso (↔ Spanyol)']
    ]),
    pt_coimbra: bangun(PT, 'Coimbra (Universitas Tertua Portugal UNESCO)', [
      ['pt_coi_kota', 'Coimbra University, Biblioteca Joanina & Figueira da Foz', 40.2033, -8.4103, 'kota', 'University of Coimbra (UNESCO)|Biblioteca Joanina|Figueira da Foz']
    ]),
    pt_castelobranco: bangun(PT, 'Castelo Branco (Monsanto Desa Batu)', [
      ['pt_cbr_kota', 'Castelo Branco, Covilhã & Monsanto', 39.8222, -7.4909, 'bukit', 'Monsanto Stone Village|Castelo Branco|Covilhã']
    ]),
    pt_leiria: bangun(PT, 'Leiria (Biara Batalha UNESCO, Fátima & Ombak Raksasa Nazaré)', [
      ['pt_lei_kota', 'Leiria, Nazaré, Óbidos & Fátima Sanctuary', 39.7436, -8.8071, 'pesisir', 'Nazaré North Canyon|Batalha Monastery (UNESCO)|Fátima|Óbidos']
    ]),
    pt_santarem: bangun(PT, 'Santarém (Biara Tomar UNESCO)', [
      ['pt_san_kota', 'Santarém, Tomar Convent of Christ & Almourol', 39.2362, -8.6860, 'tol', 'Convent of Christ Tomar (UNESCO)|Almourol Island Castle|Santarém']
    ]),
    pt_lisbon: bangun(PT, 'Lisbon / Lisboa (Ibu Kota · Belém, Alfama, Sintra & Cabo da Roca)', [
      ['pt_lis_kota', 'Lisbon Alfama, Torre de Belém, Sintra & Cabo da Roca', 38.7223, -9.1393, 'kota', 'Torre de Belém (UNESCO)|Alfama|Central Mosque Lisbon|Sintra Pena Palace|Cabo da Roca']
    ])
  };

  var PS = 'Portugal Selatan & Kepulauan Atlantik (7 Wilayah)';
  var PT_SELATAN = {
    pt_setubal: bangun(PS, 'Setúbal (Jembatan Vasco da Gama, Arrábida & Sines)', [
      ['pt_set_kota', 'Setúbal, Serra da Arrábida & Sines Port', 38.5244, -8.8882, 'pesisir', 'Serra da Arrábida|Setúbal|Sines Port|Troia Peninsula']
    ]),
    pt_portalegre: bangun(PS, 'Portalegre (Benteng Bintang Elvas UNESCO ↔ Badajoz Spanyol)', [
      ['pt_ptg_kota', 'Portalegre, Marvão & Elvas A6 (↔ Badajoz)', 39.2967, -7.4285, 'mulus', 'Elvas Garrison (UNESCO)|Marvão Eagle\'s Nest|Portalegre']
    ]),
    pt_evora: bangun(PS, 'Évora (Kota Tua & Kuil Romawi Diana UNESCO)', [
      ['pt_evo_kota', 'Évora Roman Temple, Chapel of Bones & Monsaraz', 38.5714, -7.9135, 'mulus', 'Évora Historic Centre (UNESCO)|Temple of Diana|Monsaraz']
    ]),
    pt_beja: bangun(PS, 'Beja (Dataran Alentejo)', [
      ['pt_bej_kota', 'Beja Castle, Mértola & Alqueva Dark Sky', 38.0151, -7.8632, 'mulus', 'Beja Castle|Mértola Mosque-Church|Alqueva Lake']
    ]),
    pt_faro: bangun(PS, 'Faro / Algarve (Lagos, Benagil Cave & Vila Real ↔ Huelva Spanyol)', [
      ['pt_far_kota', 'Faro, Albufeira, Lagos Benagil & Ponta de Sagres', 37.0194, -7.9322, 'pesisir', 'Benagil Sea Cave|Lagos Ponta da Piedade|Faro|Vila Real (↔ Spanyol)']
    ]),
    pt_azores: bangun(PS, 'Azores [Region Otonom] (Ponta Delgada & Danau Kawah Sete Cidades)', [
      ['pt_azo_kota', 'Ponta Delgada São Miguel, Sete Cidades & Terceira', 37.7412, -25.6756, 'pesisir', 'Sete Cidades Crater Lakes|Ponta Delgada|Angra do Heroísmo (UNESCO)|Pico', 1]
    ]),
    pt_madeira: bangun(PS, 'Madeira [Region Otonom] (Funchal, Pico do Arieiro & Porto Santo)', [
      ['pt_mad_kota', 'Funchal Port, Monte Cable Car & Pico do Arieiro', 32.6669, -16.9241, 'pesisir', 'Funchal Old Town|Pico do Arieiro|Cabo Girão|Porto Santo', 1]
    ])
  };

  var PENDUDUK_PT = {
    pt_lisbon: 2320000, pt_porto: 1810000, pt_setubal: 880000, pt_braga: 855000,
    pt_aveiro: 705000, pt_faro: 472000, pt_leiria: 465000, pt_santarem: 430000,
    pt_coimbra: 412000, pt_viseu: 355000, pt_madeira: 255000, pt_azores: 240000,
    pt_viana: 232000, pt_vilareal: 186000, pt_castelobranco: 178000, pt_evora: 152000,
    pt_beja: 145000, pt_guarda: 143000, pt_braganca: 122000, pt_portalegre: 105000
  };
  var IBADAH_PT = {
    pt_lis_kota: ['Central Mosque of Lisbon (Mesquita Central de Lisboa)', 'Lisbon Cathedral']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_PT, { luarNegeri: true, negara: 'pt', penduduk: PENDUDUK_PT }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('pt_utara', 'Portugal Utara: Porto, Minho & Douro (6 Distrik)', PT_UTARA);
  daftar('pt_tengah', 'Portugal Tengah & Lisbon (7 Distrik)', PT_TENGAH);
  daftar('pt_selatan', 'Alentejo, Algarve & Kepulauan Atlantik (7 Wilayah)', PT_SELATAN);
})(typeof window !== 'undefined' ? window : this);
