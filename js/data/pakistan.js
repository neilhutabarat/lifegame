/* pakistan.js — Peta Wilayah Pakistan rinci per Provinsi -> Kota/Distrik -> Tehsil -> Kelurahan/Desa (Mohalla/Mauza/Deh).
   Menghubungkan gerbang Attari–Wagah (India AH1) melalui Grand Trunk Road N5, Motorway M2/M5, N40 Taftan, hingga N10 Makran Coast (Gwadar–Rimdan Iran). */
(function (g) {
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  var PB = 'Pakistan Timur (Punjab & Islamabad · AH1)';
  var PK_TIMUR = {
    pk_lahore: bangun(PB, 'Lahore (Punjab — Gerbang Wagah Border)', [
      ['pk_lhr_wagah', 'Wagah–Jallo & Lahore Timur', 31.6047, 74.5729, 'kota', 'Wagah Border Gate (Pos Attari India)|Bata Pur|Jallo Mor|Manawan|Harbanspura|Mughalpura|Dharampura'],
      ['pk_lhr_kota', 'Lahore Tengah, Badshahi & Gulberg', 31.5204, 74.3587, 'kota', 'Walled City (Androon Lahore)|Minar-e-Pakistan|Anarkali|Mall Road|Gulberg III|Liberty Market|Model Town|DHA Lahore'],
      ['pk_lhr_sheikh', 'Sheikhupura, Kasur & Gujranwala', 31.7131, 73.9783, 'mulus', 'Sheikhupura Qila|Shahdara|Muridke|Gujranwala|Wazirabad|Sialkot|Kasur|Ganda Singh Wala|Pattoki'],
      ['pk_lhr_faisalabad', 'Faisalabad, Sahiwal & Okara', 31.4504, 73.1350, 'kota', 'Faisalabad Clock Tower|Jhang|Chiniot|Sahiwal|Harappa Ruins|Okara|Pakpattan']
    ]),
    pk_islamabad: bangun(PB, 'Islamabad & Rawalpindi (M1/M2 Motorway)', [
      ['pk_isb_pusat', 'Islamabad Capital Territory (F/G Sectors)', 33.6844, 73.0479, 'kota', 'Sector F-6 Super Market|Sector F-7 Jinnah Super|Blue Area|Faisal Mosque (F-8)|Sector G-9|Bani Gala|Saidpur Village|Rawat'],
      ['pk_isb_rwp', 'Rawalpindi, Taxila & Murree', 33.5651, 73.0169, 'perbukitan', 'Saddar Rawalpindi|Raja Bazaar|Chaklala|Bahria Town|Taxila Museum|Wah Cantt|Murree Mall Road|Kahuta'],
      ['pk_isb_jhelum', 'Jhelum, Chakwal & Sargodha (M2 Salt Range)', 32.9425, 72.9278, 'mulus', 'Jhelum Bridge|Rohtas Fort|Gujrat|Chakwal|Katas Raj|Khewra Salt Mine|Sargodha|Mianwali']
    ]),
    pk_multan: bangun(PB, 'Multan, Bahawalpur & Punjab Selatan (M5)', [
      ['pk_mlt_pusat', 'Multan City & Khanewal', 30.1575, 71.5249, 'kota', 'Hussain Agahi|Bosan Road|Shrine Shah Rukn-e-Alam|Cantt Multan|Shujabad|Khanewal|Kabirwala|Vehari'],
      ['pk_mlt_bhw', 'Bahawalpur, Lodhran & Rahim Yar Khan', 29.3544, 71.6911, 'mulus', 'Noor Mahal Bahawalpur|Derawar Fort (Cholistan)|Ahmadpur East|Uch Sharif|Lodhran|Sadiqabad|Rahim Yar Khan|Dera Ghazi Khan']
    ])
  };

  var NW = 'Pakistan Utara & Barat Laut (KPK–Gilgit–Kashmir)';
  var PK_UTARA = {
    pk_peshawar: bangun(NW, 'Peshawar & Khyber Pakhtunkhwa (M1/AH1)', [
      ['pk_pew_pusat', 'Peshawar, Mardan & Torkham', 34.0151, 71.5249, 'kota', 'Qissa Khwani Bazaar|Hayatabad|Saddar Peshawar|Charsadda|Mardan|Nowshera|Jamrud|Landi Kotal (Torkham)'],
      ['pk_pew_swat', 'Swat (Mingora), Abbottabad & DI Khan', 34.7717, 72.3602, 'gunung', 'Mingora Swat|Malam Jabba|Kalam Valley|Mansehra|Abbottabad|Kohat|Bannu|Dera Ismail Khan']
    ]),
    pk_gilgit: bangun(NW, 'Gilgit-Baltistan (Karakoram Highway N35)', [
      ['pk_gb_gilgit', 'Gilgit, Hunza & Skardu', 35.9208, 74.3080, 'gunung', 'Gilgit Bazaar|Nomal|Karimabad (Hunza)|Passu Cones|Sost (Khunjerab Hwy)|Chilas|Skardu|Shangrila Kachura']
    ]),
    pk_azad: bangun(NW, 'Azad Kashmir (Muzaffarabad–Mirpur)', [
      ['pk_ajk_muz', 'Muzaffarabad, Neelum & Mirpur', 34.3700, 73.4711, 'gunung', 'Muzaffarabad City|Chattar Kalas|Neelum Valley (Athmuqam)|Rawalakot|Bagh|Mirpur New City']
    ])
  };

  var SD = 'Pakistan Selatan (Sindh · M9–N55)';
  var PK_SINDH = {
    pk_sukkur: bangun(SD, 'Sukkur, Larkana & Jacobabad (Indus N55)', [
      ['pk_skz_pusat', 'Sukkur, Rohri & Shikarpur', 27.7052, 68.8574, 'mulus', 'Lansdowne Bridge Sukkur|Rohri Junction|Shikarpur|Jacobabad (Gerbang Balochistan)|Ghotki|Khairpur|Kot Diji Fort'],
      ['pk_skz_larkana', 'Larkana, Mohenjo-Daro & Nawabshah', 27.5570, 68.2028, 'mulus', 'Larkana City|Dokri (Mohenjo-Daro)|Dadu|Sehwan Sharif|Shaheed Benazirabad (Nawabshah)|Mirpur Khas']
    ]),
    pk_karachi: bangun(SD, 'Karachi & Hyderabad (Pelabuhan Arab)', [
      ['pk_khi_pusat', 'Karachi Saddar, Clifton & DHA', 24.8607, 67.0011, 'kota', 'Saddar Empress Market|Mazar-e-Quaid|Clifton Sea View|DHA Phase 6|Kemari Harbour|Korangi|Gulshan-e-Iqbal|Port Qasim|Hawksbay'],
      ['pk_khi_hyd', 'Hyderabad, Thatta & Jamshoro', 25.3960, 68.3578, 'mulus', 'Latifabad Hyderabad|Qasimabad|Jamshoro|Makli Necropolis Thatta|Keenjhar Lake|Badin|Tharparkar (Mithi)'],
      ['pk_khi_lasbela', 'Hub, Uthal & Bela (Koridor N25 ke Quetta/Makran)', 25.0528, 66.8906, 'mulus', 'Hub Industrial|Gadani Shipbreaking|Uthal|Zero Point Makran Hwy|Bela Town']
    ])
  };

  var BL = 'Pakistan Barat (Balochistan · Gerbang Iran)';
  var PK_BALOCH = {
    pk_quetta: bangun(BL, 'Quetta, Sibi & Kalat (Sibi–Quetta Hwy)', [
      ['pk_qta_pusat', 'Quetta City, Hanna & Chaman', 30.1798, 66.9750, 'perbukitan', 'Jinnah Road Quetta|Liaquat Bazaar|Hanna Lake|Sariab|Kuchlak|Ziarat|Pishin|Chaman|Bolan Pass (Mach)'],
      ['pk_qta_kalat', 'Mastung, Kalat, Sibi & Khuzdar (N25)', 29.8000, 66.8456, 'bukit', 'Mastung|Manguchar|Kalat Town|Surab|Khuzdar|Wadh|Sibi|Dera Murad Jamali']
    ]),
    pk_dalbandin: bangun(BL, 'Nushki, Dalbandin & Taftan (N40 AH2 Iran)', [
      ['pk_dlb_nushki', 'Nushki, Dalbandin & Nok Kundi (RCD/N40)', 28.8854, 64.4079, 'tanah', 'Nushki Bazar|Ahmad Wal|Dalbandin Town|Yakmach|Chagai|Nok Kundi|Saindak'],
      ['pk_dlb_taftan', 'Taftan Border Gate (AH2 ↔ Mirjaveh Iran)', 28.9675, 61.5844, 'tanah', 'Taftan Immigration Terminal (Gerbang Iran)|Pakistan House Taftan|Qila Ladgasht|Mashkhel|Washuk']
    ]),
    pk_gwadar: bangun(BL, 'Gwadar, Turbat & Rimdan (N10 Makran Coast)', [
      ['pk_gwd_kota', 'Gwadar Port, Pasni & Ormara', 25.1264, 62.3225, 'pesisir', 'Gwadar Deep Sea Port|Koh-e-Batil|Pishukan|Jiwani|Pasni|Ormara|Kund Malir (Hingol)'],
      ['pk_gwd_turbat', 'Turbat (Kech), Panjgur & Rimdan–Gabd', 26.0028, 63.0544, 'tanah', 'Turbat Bazaar|Absor|Mand|Panjgur|Hoshab|Gabd–Rimdan Border (↔ Chabahar Iran)']
    ])
  };

  var PENDUDUK_PK = {
    pk_lahore: 14500000, pk_islamabad: 8200000, pk_multan: 12400000,
    pk_peshawar: 9800000, pk_gilgit: 1850000, pk_azad: 4300000,
    pk_sukkur: 6400000, pk_karachi: 22500000,
    pk_quetta: 4800000, pk_dalbandin: 1150000, pk_gwadar: 2100000
  };

  var IBADAH_PK = {
    pk_lhr_kota: ['Badshahi Mosque Lahore', 'Wazir Khan Mosque', 'Data Darbar'],
    pk_isb_pusat: ['Faisal Mosque Islamabad', 'Lal Masjid'],
    pk_mlt_pusat: ['Tomb of Shah Rukn-e-Alam', 'Eidgah Mosque Multan'],
    pk_pew_pusat: ['Mahabat Khan Mosque Peshawar'],
    pk_khi_pusat: ['Masjid-e-Tooba Karachi', 'New Memon Masjid']
  };

  function daftar(id, nama, data) {
    var a = [id, nama, data, null, IBADAH_PK, { luarNegeri: true, negara: 'pk', penduduk: PENDUDUK_PK }];
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  }
  daftar('pk_timur', 'Pakistan Timur (Punjab–Lahore–Wagah)', PK_TIMUR);
  daftar('pk_utara', 'Pakistan Utara (Islamabad–Peshawar–Gilgit)', PK_UTARA);
  daftar('pk_sindh', 'Pakistan Selatan (Sindh–Karachi)', PK_SINDH);
  daftar('pk_baloch', 'Pakistan Barat (Balochistan–Taftan–Gwadar)', PK_BALOCH);
})(typeof window !== 'undefined' ? window : this);
