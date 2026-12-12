/* swedia.js — Peta Wilayah Swedia 100% (21 Län / Counties resmi). */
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
  var P = 'Swedia (21 Län)';
  var DATA = {
    se_stockholm: bangun(P, 'Stockholms län (Stockholm, Solna & Södertälje)', [
      ['se_sto_kota', 'Stockholm, Solna, Södertälje & Nynäshamn', 59.3293, 18.0686, 'kota', 'Gamla Stan Stockholm|Södermalm|Värtahamnen Port (Feri ↔ Helsinki/Tallinn)|Solna|Södertälje|Nynäshamn Port (↔ Gotland/Polandia)', 0]
    ]),
    se_uppsala: bangun(P, 'Uppsala län (Uppsala & Enköping)', [
      ['se_upp_kota', 'Uppsala, Enköping & Tierp', 59.8586, 17.6389, 'mulus', 'Uppsala Cathedral|Uppsala University|Enköping|Bålsta|Tierp', 0]
    ]),
    se_sodermanland: bangun(P, 'Södermanlands län (Nyköping & Eskilstuna)', [
      ['se_sod_kota', 'Eskilstuna, Nyköping & Katrineholm', 58.7530, 17.0079, 'mulus', 'Eskilstuna|Nyköping (Skavsta)|Katrineholm|Strängnäs', 0]
    ]),
    se_ostergotland: bangun(P, 'Östergötlands län (Linköping & Norrköping)', [
      ['se_ost_kota', 'Linköping, Norrköping & Motala', 58.4108, 15.6214, 'mulus', 'Linköping|Norrköping|Motala (Göta Canal)|Mjölby', 0]
    ]),
    se_jonkoping: bangun(P, 'Jönköpings län (Jönköping & Värnamo)', [
      ['se_jon_kota', 'Jönköping, Huskvarna & Värnamo', 57.7826, 14.1618, 'mulus', 'Jönköping (Danau Vättern)|Huskvarna|Nässjö|Värnamo', 0]
    ]),
    se_kronoberg: bangun(P, 'Kronobergs län (Växjö & Älmhult)', [
      ['se_kro_kota', 'Växjö, Ljungby & Älmhult', 56.8790, 14.8059, 'mulus', 'Växjö|Älmhult (IKEA Origin)|Ljungby|Alvesta', 0]
    ]),
    se_kalmar: bangun(P, 'Kalmar län (Kalmar, Västervik & Öland)', [
      ['se_kal_kota', 'Kalmar, Oskarshamn & Västervik', 56.6634, 16.3568, 'pesisir', 'Kalmar Castle|Öland Bridge|Oskarshamn (Feri ↔ Gotland)|Västervik', 0]
    ]),
    se_gotland: bangun(P, 'Gotlands län (Pulau Gotland & Visby)', [
      ['se_got_kota', 'Visby & Slite (Pulau Gotland)', 57.6348, 18.2948, 'pesisir', 'Visby Medieval Town UNESCO|Visby Port (Feri ↔ Nynäshamn/Oskarshamn)|Slite', 1]
    ]),
    se_blekinge: bangun(P, 'Blekinge län (Karlskrona & Karlshamn)', [
      ['se_ble_kota', 'Karlskrona, Ronneby & Karlshamn', 56.1612, 15.5869, 'pesisir', 'Karlskrona Naval Port UNESCO|Ronneby|Karlshamn (Feri ↔ Klaipėda)', 0]
    ]),
    se_skane: bangun(P, 'Skåne län (Malmö, Lund, Helsingborg & Trelleborg)', [
      ['se_ska_kota', 'Malmö, Lund, Helsingborg & Trelleborg', 55.6050, 13.0038, 'kota', 'Turning Torso Malmö|Øresund Bridge (↔ Copenhagen Denmark)|Lund|Helsingborg (Feri ↔ Helsingør)|Trelleborg Port (↔ Jerman/Polandia)', 0]
    ]),
    se_halland: bangun(P, 'Hallands län (Halmstad, Varberg & Falkenberg)', [
      ['se_hal_kota', 'Halmstad, Varberg & Kungsbacka', 56.6745, 12.8578, 'pesisir', 'Halmstad|Falkenberg|Varberg (Feri ↔ Grenaa Denmark)|Kungsbacka', 0]
    ]),
    se_vastragotaland: bangun(P, 'Västra Götalands län (Gothenburg, Borås & Trollhättan)', [
      ['se_goteborg_kota', 'Gothenburg, Borås, Trollhättan & Uddevalla', 57.7089, 11.9746, 'kota', 'Gothenburg Port (Feri ↔ Frederikshavn/Kiel)|Liseberg|Borås|Trollhättan|Skövde|Uddevalla', 0]
    ]),
    se_varmland: bangun(P, 'Värmlands län (Karlstad & Charlottenberg)', [
      ['se_var_kota', 'Karlstad, Kristinehamn & Arvika', 59.4022, 13.5115, 'mulus', 'Karlstad (Danau Vänern)|Kristinehamn|Arvika|Charlottenberg (↔ Kongsvinger Norwegia)', 0]
    ]),
    se_orebro: bangun(P, 'Örebro län (Örebro & Karlskoga)', [
      ['se_ore_kota', 'Örebro, Karlskoga & Kumla', 59.2753, 15.2134, 'mulus', 'Örebro Castle|Karlskoga|Kumla|Lindesberg', 0]
    ]),
    se_vastmanland: bangun(P, 'Västmanlands län (Västerås & Köping)', [
      ['se_vas_kota', 'Västerås, Sala & Köping', 59.6099, 16.5448, 'mulus', 'Västerås|Köping|Sala|Fagersta', 0]
    ]),
    se_dalarna: bangun(P, 'Dalarnas län (Falun, Borlänge & Mora)', [
      ['se_dal_kota', 'Falun, Borlänge, Mora & Sälen', 60.6065, 15.6355, 'gunung', 'Falun Copper Mine UNESCO|Borlänge|Mora (Vasaloppet)|Sälen', 0]
    ]),
    se_gavleborg: bangun(P, 'Gävleborgs län (Gävle, Sandviken & Hudiksvall)', [
      ['se_gav_kota', 'Gävle, Sandviken & Hudiksvall', 60.6749, 17.1413, 'mulus', 'Gävle|Sandviken|Söderhamn|Hudiksvall', 0]
    ]),
    se_vasternorrland: bangun(P, 'Västernorrlands län (Sundsvall, Härnösand & Örnsköldsvik)', [
      ['se_vnr_kota', 'Sundsvall, Härnösand & Örnsköldsvik', 62.3908, 17.3069, 'pesisir', 'Sundsvall|Härnösand|High Coast Bridge|Örnsköldsvik', 0]
    ]),
    se_jamtland: bangun(P, 'Jämtlands län (Östersund & Åre)', [
      ['se_jam_kota', 'Östersund, Åre & Storlien (↔ Trondheim)', 63.1767, 14.6361, 'gunung', 'Östersund (Storsjön)|Åre Ski Resort|Storlien (E14 ↔ Trondheim Norwegia)', 0]
    ]),
    se_vasterbotten: bangun(P, 'Västerbottens län (Umeå & Skellefteå)', [
      ['se_vbt_kota', 'Umeå, Skellefteå & Lycksele', 63.8258, 20.2630, 'mulus', 'Umeå University|Umeå Port (Feri ↔ Vaasa Finlandia)|Skellefteå|Lycksele', 0]
    ]),
    se_norrbotten: bangun(P, 'Norrbottens län (Luleå, Kiruna & Haparanda)', [
      ['se_nbt_kota', 'Luleå, Kiruna, Gällivare & Haparanda', 65.5848, 22.1567, 'gunung', 'Luleå Gammelstad UNESCO|Kiruna Icehotel|Riksgränsen (↔ Narvik Norwegia)|Haparanda (E4 ↔ Tornio Finlandia)', 0]
    ])
  };
  var A_SE = ['se_swedia', 'Swedia', DATA, null, { se_sto_kota: ['Stockholm Mosque (Södermalm)'], se_ska_kota: ['Malmö Mosque'] }, { luarNegeri: true, negara: 'se', penduduk: { se_stockholm: 2450000, se_uppsala: 405000, se_sodermanland: 302000, se_ostergotland: 472000, se_jonkoping: 369000, se_kronoberg: 204000, se_kalmar: 247000, se_gotland: 61000, se_blekinge: 158000, se_skane: 1420000, se_halland: 344000, se_vastragotaland: 1765000, se_varmland: 284000, se_orebro: 308000, se_vastmanland: 281000, se_dalarna: 288000, se_gavleborg: 286000, se_vasternorrland: 243000, se_jamtland: 133000, se_vasterbotten: 278000, se_norrbotten: 249000 } }];
  if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, A_SE);
  else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(A_SE); }
})(typeof window !== 'undefined' ? window : this);
