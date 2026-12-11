/* albania.js — Peta Wilayah Republik Albania LENGKAP 12/12 Qark (County).
   Menghubungkan Yunani (Kakavia), Makedonia Utara (Qafë Thanë), Montenegro (Hani i Hotit), serta Feri Laut Adriatik Durrës/Vlorë ↔ Italia. Zona waktu CET (UTC+1). */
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

  var AL_P = 'Republik Albania (12/12 Qark / County)';
  var AL_DATA = {
    al_tirana: bangun(AL_P, 'Tirana (Ibu Kota · Skanderbeg Square & Gunung Dajti)', [
      ['al_tia_kota', 'Tirana Center, Blloku & Dajti Cable Car', 41.3275, 19.8187, 'kota', 'Skanderbeg Square|Et\'hem Bey Mosque|Namazgah Mosque|Dajti Mountain']
    ]),
    al_durres: bangun(AL_P, 'Durrës (Pelabuhan RoRo Utama ↔ Bari/Ancona Italia & Krujë)', [
      ['al_dur_kota', 'Durrës Port, Amphitheatre & Krujë Castle', 41.3246, 19.4565, 'pesisir', 'Durrës Port (↔ Bari Italia)|Roman Amphitheatre|Krujë Castle']
    ]),
    al_shkoder: bangun(AL_P, 'Shkodër (Benteng Rozafa, Danau Shkodra & Theth)', [
      ['al_shk_kota', 'Shkodër, Theth Alps & Hani i Hotit (↔ Montenegro)', 42.0693, 19.5033, 'gunung', 'Rozafa Castle|Theth National Park|Hani i Hotit (↔ Montenegro)|Lake Shkodra']
    ]),
    al_lezhe: bangun(AL_P, 'Lezhë (Pesisir Shëngjin)', [
      ['al_lez_kota', 'Lezhë, Shëngjin Beach & Laguna Patoku', 41.7836, 19.6436, 'pesisir', 'Lezhë Memorial|Shëngjin|Rana e Hedhun']
    ]),
    al_kukes: bangun(AL_P, 'Kukës (Alpen Albania & Lembah Valbona)', [
      ['al_kuk_kota', 'Kukës, Tropojë & Valbona Valley', 42.0769, 20.4219, 'gunung', 'Valbona Valley|Fierza Lake|Kukës|A1 Rruga e Kombit']
    ]),
    al_diber: bangun(AL_P, 'Dibër (Peshkopi & Pegunungan Korab)', [
      ['al_dib_kota', 'Peshkopi, Burrel & Gunung Korab', 41.6850, 20.4289, 'gunung', 'Peshkopi|Mt. Korab|Burrel|Lura Lakes']
    ]),
    al_elbasan: bangun(AL_P, 'Elbasan (Benteng Elbasan & Jalur Qafë Thanë ↔ Makedonia)', [
      ['al_elb_kota', 'Elbasan, Librazhd & Pogradec Corridor', 41.1125, 20.0822, 'bukit', 'Elbasan Castle|Librazhd|Gramsh|Shkumbin Valley']
    ]),
    al_fier: bangun(AL_P, 'Fier (Kota Kuno Apollonia)', [
      ['al_fie_kota', 'Fier, Apollonia Archaeological Park & Lushnjë', 40.7239, 19.5561, 'mulus', 'Apollonia Ancient City|Fier|Lushnjë|Divjakë Lagoon']
    ]),
    al_berat: bangun(AL_P, 'Berat (Kota Seribu Jendela UNESCO)', [
      ['al_ber_kota', 'Berat Mangalem, Gorica & Ngarai Osum', 40.7058, 19.9522, 'bukit', 'Berat Castle (UNESCO)|Mangalem Quarter|Osum Canyon']
    ]),
    al_korce: bangun(AL_P, 'Korçë (Kota Budaya & Danau Pogradec)', [
      ['al_kor_kota', 'Korçë, Pogradec (Lake Ohrid) & Voskopojë', 40.6186, 20.7808, 'gunung', 'Korçë Old Bazaar|Pogradec Lake Ohrid|Voskopojë|Qafë Thanë']
    ]),
    al_vlore: bangun(AL_P, 'Vlorë (Riviera Albania, Celah Llogara & Sarandë)', [
      ['al_vlo_kota', 'Vlorë Port, Himarë, Sarandë & Butrint UNESCO', 40.4661, 19.4914, 'pesisir', 'Vlorë Port|Llogara Pass|Ksamil & Sarandë|Butrint (UNESCO)']
    ]),
    al_gjirokaster: bangun(AL_P, 'Gjirokastër (Kota Batu UNESCO & Pos Kakavia ↔ Yunani)', [
      ['al_gjr_kota', 'Gjirokastër Bazaar, Blue Eye & Kakavia Border', 40.0758, 20.1389, 'bukit', 'Gjirokastër Castle (UNESCO)|Blue Eye (Syri i Kaltër)|Kakavia (↔ Yunani)']
    ])
  };

  var PENDUDUK_AL = {
    al_tirana: 925000, al_durres: 292000, al_fier: 280000, al_elbasan: 260000,
    al_shkoder: 195000, al_vlore: 185000, al_korce: 198000, al_lezhe: 118000,
    al_berat: 115000, al_diber: 110000, al_kukes: 72000, al_gjirokaster: 55000
  };
  var IBADAH_AL = {
    al_tia_kota: ['Et\'hem Bey Mosque Tirana', 'Namazgah Great Mosque Tirana'],
    al_ber_kota: ['Lead Mosque Berat']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_AL, { luarNegeri: true, negara: 'al', penduduk: PENDUDUK_AL }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('al_albania', 'Albania (12/12 Qark)', AL_DATA);
})(typeof window !== 'undefined' ? window : this);
