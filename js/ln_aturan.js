/* ln_aturan.js — Malaysia Timur (Sarawak, Sabah) & Brunei lewat jalur darat: pos lintas batas, bebas visa WNI, overstay, dompet MYR/BND, bus lokal.
   Sumber (dicek 30 Nov 2026): bebas visa WNI Malaysia 30 hari & Brunei 14 hari (Passport Index 2026 / Wikipedia / GNFI);
   PLBN Entikong–Tebedu, Aruk–Biawak, Jagoi Babang–Serikin, Nanga Badau (Badau)–Lubok Antu (setkab/Kemlu/IKMAS 2024).
   Nilai game (bukan data resmi): tarif bus per km, tiket feri Nunukan–Tawau, larangan masuk 30 hari setelah deportasi.
   Mengikuti pola KK_SG (js/sg_aturan.js). Kendaraan pribadi RI tidak boleh dibawa (butuh izin kendaraan asing). */
(function (g) {
  'use strict';
  var BAN_HARI = 30;
  var NEGARA = {
    my: { id: 'my', nama: 'Malaysia', bendera: '🇲🇾', hari: 30, mata: 'MYR', simbol: 'RM', tarifKm: 0.30, tarifMin: 1.5 },
    bn: { id: 'bn', nama: 'Brunei Darussalam', bendera: '🇧🇳', hari: 14, mata: 'BND', simbol: 'B$', tarifKm: 0.22, tarifMin: 1.0 },
    tl: { id: 'tl', nama: 'Timor-Leste', bendera: '🇹🇱', hari: 30, mata: 'USD', simbol: '$', tarifKm: 0.25, tarifMin: 1.0, voaUsd: 30 },
    th: { id: 'th', nama: 'Thailand', bendera: '🇹🇭', hari: 30, mata: 'THB', simbol: '฿', tarifKm: 3.0, tarifMin: 20 },
    mm: { id: 'mm', nama: 'Myanmar', bendera: '🇲🇲', hari: 28, mata: 'MMK', simbol: 'K', tarifKm: 80, tarifMin: 500, voaUsd: 50 },
    bd: { id: 'bd', nama: 'Bangladesh', bendera: '🇧🇩', hari: 30, mata: 'BDT', simbol: '৳', tarifKm: 5, tarifMin: 30, voaUsd: 51 },
    'in': { id: 'in', nama: 'India', bendera: '🇮🇳', hari: 30, mata: 'INR', simbol: '₹', tarifKm: 4, tarifMin: 25, voaUsd: 25 },
    pk: { id: 'pk', nama: 'Pakistan', bendera: '🇵🇰', hari: 30, mata: 'PKR', simbol: '₨', tarifKm: 12, tarifMin: 80, voaUsd: 35 },
    ir: { id: 'ir', nama: 'Iran', bendera: '🇮🇷', hari: 30, mata: 'IRR', simbol: '﷼', tarifKm: 2500, tarifMin: 15000, voaUsd: 40 },
    iq: { id: 'iq', nama: 'Irak', bendera: '🇮🇶', hari: 30, mata: 'IQD', simbol: 'ع.د', tarifKm: 60, tarifMin: 500, voaUsd: 77 },
    kw: { id: 'kw', nama: 'Kuwait', bendera: '🇰🇼', hari: 30, mata: 'KWD', simbol: 'د.ك', tarifKm: 0.015, tarifMin: 0.25, voaUsd: 10 },
    jo: { id: 'jo', nama: 'Yordania', bendera: '🇯🇴', hari: 30, mata: 'JOD', simbol: 'د.أ', tarifKm: 0.04, tarifMin: 0.5, voaUsd: 56 },
    sa: { id: 'sa', nama: 'Arab Saudi', bendera: '🇸🇦', hari: 90, mata: 'SAR', simbol: '﷼', tarifKm: 0.25, tarifMin: 2.0, voaUsd: 80 },
    ae: { id: 'ae', nama: 'Uni Emirat Arab', bendera: '🇦🇪', hari: 30, mata: 'AED', simbol: 'د.إ', tarifKm: 0.35, tarifMin: 3.0 },
    qa: { id: 'qa', nama: 'Qatar', bendera: '🇶🇦', hari: 30, mata: 'QAR', simbol: 'ر.ق', tarifKm: 0.30, tarifMin: 2.5 },
    bh: { id: 'bh', nama: 'Bahrain', bendera: '🇧🇭', hari: 14, mata: 'BHD', simbol: 'د.ب', tarifKm: 0.03, tarifMin: 0.3, voaUsd: 14 },
    om: { id: 'om', nama: 'Oman', bendera: '🇴🇲', hari: 14, mata: 'OMR', simbol: 'ر.ع.', tarifKm: 0.03, tarifMin: 0.3 },
    ye: { id: 'ye', nama: 'Yaman', bendera: '🇾🇪', hari: 30, mata: 'YER', simbol: '﷼', tarifKm: 25, tarifMin: 200, voaUsd: 35 },
    cn: { id: 'cn', nama: 'Tiongkok', bendera: '🇨🇳', hari: 30, mata: 'CNY', simbol: '¥', tarifKm: 0.6, tarifMin: 5, voaUsd: 50 },
    hk: { id: 'hk', nama: 'Hong Kong', bendera: '🇭🇰', hari: 30, mata: 'HKD', simbol: 'HK$', tarifKm: 1.2, tarifMin: 10 },
    mo: { id: 'mo', nama: 'Makau', bendera: '🇲🇴', hari: 30, mata: 'MOP', simbol: 'MOP$', tarifKm: 1.2, tarifMin: 10 },
    tw: { id: 'tw', nama: 'Taiwan', bendera: '🇹🇼', hari: 30, mata: 'TWD', simbol: 'NT$', tarifKm: 3.5, tarifMin: 30, voaUsd: 40 },
    kr: { id: 'kr', nama: 'Korea Selatan', bendera: '🇰🇷', hari: 30, mata: 'KRW', simbol: '₩', tarifKm: 130, tarifMin: 1500, voaUsd: 40 },
    jp: { id: 'jp', nama: 'Jepang', bendera: '🇯🇵', hari: 15, mata: 'JPY', simbol: '¥', tarifKm: 22, tarifMin: 220 },
    kz: { id: 'kz', nama: 'Kazakhstan', bendera: '🇰🇿', hari: 30, mata: 'KZT', simbol: '₸', tarifKm: 25, tarifMin: 200 },
    kg: { id: 'kg', nama: 'Kirgizstan', bendera: '🇰🇬', hari: 30, mata: 'KGS', simbol: 'с', tarifKm: 6, tarifMin: 40, voaUsd: 40 },
    uz: { id: 'uz', nama: 'Uzbekistan', bendera: '🇺🇿', hari: 30, mata: 'UZS', simbol: 'soʻm', tarifKm: 700, tarifMin: 5000 },
    tm: { id: 'tm', nama: 'Turkmenistan', bendera: '🇹🇲', hari: 14, mata: 'TMT', simbol: 'm', tarifKm: 0.3, tarifMin: 2, voaUsd: 55 },
    tj: { id: 'tj', nama: 'Tajikistan', bendera: '🇹🇯', hari: 30, mata: 'TJS', simbol: 'ЅМ', tarifKm: 0.8, tarifMin: 5, voaUsd: 30 },
    af: { id: 'af', nama: 'Afghanistan', bendera: '🇦🇫', hari: 30, mata: 'AFN', simbol: '؋', tarifKm: 5, tarifMin: 40, voaUsd: 80 },
    np: { id: 'np', nama: 'Nepal', bendera: '🇳🇵', hari: 30, mata: 'NPR', simbol: 'रू', tarifKm: 5, tarifMin: 40, voaUsd: 30 },
    bt: { id: 'bt', nama: 'Bhutan', bendera: '🇧🇹', hari: 14, mata: 'BTN', simbol: 'Nu.', tarifKm: 4, tarifMin: 30, voaUsd: 40 },
    lk: { id: 'lk', nama: 'Sri Lanka', bendera: '🇱🇰', hari: 30, mata: 'LKR', simbol: 'Rs', tarifKm: 12, tarifMin: 80, voaUsd: 50 },
    mv: { id: 'mv', nama: 'Maladewa', bendera: '🇲🇻', hari: 30, mata: 'MVR', simbol: 'Rf', tarifKm: 2, tarifMin: 20 },
    sy: { id: 'sy', nama: 'Suriah', bendera: '🇸🇾', hari: 15, mata: 'SYP', simbol: '£S', tarifKm: 500, tarifMin: 3000, voaUsd: 50 },
    lb: { id: 'lb', nama: 'Lebanon', bendera: '🇱🇧', hari: 30, mata: 'LBP', simbol: 'ل.ل', tarifKm: 3500, tarifMin: 25000, voaUsd: 35 },
    ps: { id: 'ps', nama: 'Palestina', bendera: '🇵🇸', hari: 30, mata: 'ILS', simbol: '₪', tarifKm: 0.5, tarifMin: 4 },
    az: { id: 'az', nama: 'Azerbaijan', bendera: '🇦🇿', hari: 30, mata: 'AZN', simbol: '₼', tarifKm: 0.15, tarifMin: 1, voaUsd: 26 },
    ge: { id: 'ge', nama: 'Georgia', bendera: '🇬🇪', hari: 30, mata: 'GEL', simbol: '₾', tarifKm: 0.25, tarifMin: 1.5 },
    am: { id: 'am', nama: 'Armenia', bendera: '🇦🇲', hari: 30, mata: 'AMD', simbol: '֏', tarifKm: 30, tarifMin: 200, voaUsd: 10 },
    mn: { id: 'mn', nama: 'Mongolia', bendera: '🇲🇳', hari: 30, mata: 'MNT', simbol: '₮', tarifKm: 220, tarifMin: 1500 },
    kp: { id: 'kp', nama: 'Korea Utara', bendera: '🇰🇵', hari: 14, mata: 'KPW', simbol: '₩', tarifKm: 50, tarifMin: 300, voaUsd: 60 },
    cx: { id: 'cx', nama: 'Pulau Christmas', bendera: '🇨🇽', hari: 30, mata: 'AUD', simbol: 'A$', tarifKm: 0.4, tarifMin: 3, voaUsd: 35 },
    cc: { id: 'cc', nama: 'Kepulauan Cocos (Keeling)', bendera: '🇨🇨', hari: 30, mata: 'AUD', simbol: 'A$', tarifKm: 0.4, tarifMin: 3, voaUsd: 35 },
    tr: { id: 'tr', nama: 'Turki', bendera: '🇹🇷', hari: 30, mata: 'TRY', simbol: '₺', tarifKm: 2.5, tarifMin: 20 },
    cy: { id: 'cy', nama: 'Siprus', bendera: '🇨🇾', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.18, tarifMin: 1.5, voaUsd: 25 },
    gr: { id: 'gr', nama: 'Yunani', bendera: '🇬🇷', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.20, tarifMin: 1.5, voaUsd: 25 },
    bg: { id: 'bg', nama: 'Bulgaria', bendera: '🇧🇬', hari: 90, mata: 'BGN', simbol: 'лв', tarifKm: 0.25, tarifMin: 2, voaUsd: 25 },
    ro: { id: 'ro', nama: 'Rumania', bendera: '🇷🇴', hari: 90, mata: 'RON', simbol: 'lei', tarifKm: 0.5, tarifMin: 4, voaUsd: 25 },
    rs: { id: 'rs', nama: 'Serbia', bendera: '🇷🇸', hari: 30, mata: 'RSD', simbol: 'дин', tarifKm: 12, tarifMin: 100 },
    mk: { id: 'mk', nama: 'Makedonia Utara', bendera: '🇲🇰', hari: 30, mata: 'MKD', simbol: 'ден', tarifKm: 6, tarifMin: 50, voaUsd: 20 },
    al: { id: 'al', nama: 'Albania', bendera: '🇦🇱', hari: 90, mata: 'ALL', simbol: 'L', tarifKm: 12, tarifMin: 100 },
    me: { id: 'me', nama: 'Montenegro', bendera: '🇲🇪', hari: 30, mata: 'EUR', simbol: '€', tarifKm: 0.15, tarifMin: 1.2, voaUsd: 20 },
    ba: { id: 'ba', nama: 'Bosnia & Herzegovina', bendera: '🇧🇦', hari: 30, mata: 'BAM', simbol: 'KM', tarifKm: 0.25, tarifMin: 2 },
    hr: { id: 'hr', nama: 'Kroasia', bendera: '🇭🇷', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.18, tarifMin: 1.5, voaUsd: 25 },
    si: { id: 'si', nama: 'Slovenia', bendera: '🇸🇮', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.18, tarifMin: 1.5, voaUsd: 25 },
    hu: { id: 'hu', nama: 'Hungaria', bendera: '🇭🇺', hari: 90, mata: 'HUF', simbol: 'Ft', tarifKm: 45, tarifMin: 350, voaUsd: 25 },
    at: { id: 'at', nama: 'Austria', bendera: '🇦🇹', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.22, tarifMin: 2.0, voaUsd: 25 },
    cz: { id: 'cz', nama: 'Ceko', bendera: '🇨🇿', hari: 90, mata: 'CZK', simbol: 'Kč', tarifKm: 4.5, tarifMin: 35, voaUsd: 25 },
    sk: { id: 'sk', nama: 'Slovakia', bendera: '🇸🇰', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.18, tarifMin: 1.5, voaUsd: 25 },
    pl: { id: 'pl', nama: 'Polandia', bendera: '🇵🇱', hari: 90, mata: 'PLN', simbol: 'zł', tarifKm: 0.7, tarifMin: 5, voaUsd: 25 },
    de: { id: 'de', nama: 'Jerman', bendera: '🇩🇪', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.25, tarifMin: 2.2, voaUsd: 25 },
    ch: { id: 'ch', nama: 'Swiss', bendera: '🇨🇭', hari: 90, mata: 'CHF', simbol: 'CHF', tarifKm: 0.30, tarifMin: 3.0, voaUsd: 25 },
    li: { id: 'li', nama: 'Liechtenstein', bendera: '🇱🇮', hari: 90, mata: 'CHF', simbol: 'CHF', tarifKm: 0.30, tarifMin: 3.0, voaUsd: 25 },
    it: { id: 'it', nama: 'Italia', bendera: '🇮🇹', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.22, tarifMin: 1.8, voaUsd: 25 },
    va: { id: 'va', nama: 'Vatikan', bendera: '🇻🇦', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.22, tarifMin: 1.8 },
    sm: { id: 'sm', nama: 'San Marino', bendera: '🇸🇲', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.22, tarifMin: 1.8 },
    mt: { id: 'mt', nama: 'Malta', bendera: '🇲🇹', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.18, tarifMin: 1.5, voaUsd: 25 },
    nl: { id: 'nl', nama: 'Belanda', bendera: '🇳🇱', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.25, tarifMin: 2.2, voaUsd: 25 },
    be: { id: 'be', nama: 'Belgia', bendera: '🇧🇪', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.22, tarifMin: 2.0, voaUsd: 25 },
    lu: { id: 'lu', nama: 'Luksemburg', bendera: '🇱🇺', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.20, tarifMin: 2.0, voaUsd: 25 },
    fr: { id: 'fr', nama: 'Prancis', bendera: '🇫🇷', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.25, tarifMin: 2.2, voaUsd: 25 },
    mc: { id: 'mc', nama: 'Monako', bendera: '🇲🇨', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.25, tarifMin: 2.5 },
    ad: { id: 'ad', nama: 'Andorra', bendera: '🇦🇩', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.20, tarifMin: 1.8 },
    es: { id: 'es', nama: 'Spanyol', bendera: '🇪🇸', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.20, tarifMin: 1.6, voaUsd: 25 },
    pt: { id: 'pt', nama: 'Portugal', bendera: '🇵🇹', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.18, tarifMin: 1.5, voaUsd: 25 },
    gb: { id: 'gb', nama: 'Britania Raya', bendera: '🇬🇧', hari: 90, mata: 'GBP', simbol: '£', tarifKm: 0.22, tarifMin: 2.0, voaUsd: 25 },
    ie: { id: 'ie', nama: 'Irlandia', bendera: '🇮🇪', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.22, tarifMin: 2.0, voaUsd: 25 },
    dk: { id: 'dk', nama: 'Denmark', bendera: '🇩🇰', hari: 90, mata: 'DKK', simbol: 'kr', tarifKm: 2.0, tarifMin: 18, voaUsd: 25 },
    se: { id: 'se', nama: 'Swedia', bendera: '🇸🇪', hari: 90, mata: 'SEK', simbol: 'kr', tarifKm: 2.5, tarifMin: 22, voaUsd: 25 },
    no: { id: 'no', nama: 'Norwegia', bendera: '🇳🇴', hari: 90, mata: 'NOK', simbol: 'kr', tarifKm: 3.0, tarifMin: 28, voaUsd: 25 },
    fi: { id: 'fi', nama: 'Finlandia', bendera: '🇫🇮', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.25, tarifMin: 2.2, voaUsd: 25 },
    is: { id: 'is', nama: 'Islandia', bendera: '🇮🇸', hari: 90, mata: 'ISK', simbol: 'kr', tarifKm: 40, tarifMin: 350, voaUsd: 25 },
    lt: { id: 'lt', nama: 'Lituania', bendera: '🇱🇹', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.16, tarifMin: 1.4, voaUsd: 25 },
    lv: { id: 'lv', nama: 'Latvia', bendera: '🇱🇻', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.16, tarifMin: 1.4, voaUsd: 25 },
    ee: { id: 'ee', nama: 'Estonia', bendera: '🇪🇪', hari: 90, mata: 'EUR', simbol: '€', tarifKm: 0.16, tarifMin: 1.4, voaUsd: 25 },
    ua: { id: 'ua', nama: 'Ukraina', bendera: '🇺🇦', hari: 30, mata: 'UAH', simbol: '₴', tarifKm: 3.0, tarifMin: 25 },
    md: { id: 'md', nama: 'Moldova', bendera: '🇲🇩', hari: 30, mata: 'MDL', simbol: 'L', tarifKm: 1.5, tarifMin: 12, voaUsd: 20 },
    by: { id: 'by', nama: 'Belarus', bendera: '🇧🇾', hari: 30, mata: 'BYN', simbol: 'Br', tarifKm: 0.25, tarifMin: 2 },
    ru: { id: 'ru', nama: 'Rusia', bendera: '🇷🇺', hari: 30, mata: 'RUB', simbol: '₽', tarifKm: 6, tarifMin: 50, voaUsd: 52 },
    la: { id: 'la', nama: 'Laos', bendera: '🇱🇦', hari: 30, mata: 'LAK', simbol: '₭', tarifKm: 2200, tarifMin: 15000 },
    kh: { id: 'kh', nama: 'Kamboja', bendera: '🇰🇭', hari: 30, mata: 'KHR', simbol: '៛', tarifKm: 450, tarifMin: 4000 },
    vn: { id: 'vn', nama: 'Vietnam', bendera: '🇻🇳', hari: 30, mata: 'VND', simbol: '₫', tarifKm: 2500, tarifMin: 15000 },
    ph: { id: 'ph', nama: 'Filipina', bendera: '🇵🇭', hari: 30, mata: 'PHP', simbol: '₱', tarifKm: 5.5, tarifMin: 35 }
  };
  var KODE_LN = ['my', 'bn', 'tl', 'th', 'mm', 'la', 'kh', 'vn', 'ph', 'bd', 'in', 'pk', 'ir', 'iq', 'kw', 'jo', 'sa', 'ae', 'qa', 'bh', 'om', 'ye', 'cn', 'hk', 'mo', 'tw', 'kr', 'jp', 'kz', 'kg', 'uz', 'tm', 'tj', 'af', 'np', 'bt', 'lk', 'mv', 'sy', 'lb', 'ps', 'az', 'ge', 'am', 'mn', 'kp', 'cx', 'cc', 'tr', 'cy', 'gr', 'bg', 'ro', 'rs', 'mk', 'al', 'me', 'ba', 'hr', 'si', 'hu', 'at', 'cz', 'sk', 'pl', 'de', 'ch', 'li', 'it', 'va', 'sm', 'mt', 'nl', 'be', 'lu', 'fr', 'mc', 'ad', 'es', 'pt', 'gb', 'ie', 'dk', 'se', 'no', 'fi', 'is', 'lt', 'lv', 'ee', 'ua', 'md', 'by', 'ru'];
  function setAksesLn(aktif) {
    var a = {};
    KODE_LN.forEach(function (k) { a[k] = aktif === k; });
    g.KK_LN_AKSES = a;
  }
  /* indo = sisi Indonesia {kab, kec}; luar = sisi asing; biayaRp = tiket feri/angkutan penyeberangan (nilai game) */
  var POS = [
    { id: 'entikong', nama: 'PLBN Entikong ↔ Tebedu', indo: ['sanggau', 'sgu_entikong'], luar: ['my_serian', 'my_srn_tebedu'], neg: 'my', biayaRp: 0 },
    { id: 'aruk', nama: 'PLBN Aruk ↔ Biawak (Lundu)', indo: ['sambas', 'sbs_sajingan'], luar: ['my_kuching', 'my_kch_lundu'], neg: 'my', biayaRp: 0 },
    { id: 'jagoi', nama: 'PLBN Jagoi Babang ↔ Serikin (Bau)', indo: ['bengkayang', 'bky_jbabang'], luar: ['my_kuching', 'my_kch_bau'], neg: 'my', biayaRp: 0 },
    { id: 'badau', nama: 'PLBN Nanga Badau ↔ Lubok Antu', indo: ['kapuashulu', 'kh_badau'], luar: ['my_sriaman', 'my_sri_lubokantu'], neg: 'my', biayaRp: 0 },
    { id: 'nunukan', nama: 'Pelabuhan Nunukan ↔ Tawau (kapal)', indo: ['nunukan', 'nnk_kota'], luar: ['my_tawau', 'my_twu_tawau'], neg: 'my', biayaRp: 350000 },
    { id: 'batam_stulang', nama: 'Batam Centre ↔ Stulang Laut (Johor Bahru)', indo: ['batam', 'btm_batamkota'], luar: ['my_johor', 'my_jhr_jb'], neg: 'my', biayaRp: 450000 },
    { id: 'karimun_kukup', nama: 'Tanjung Balai Karimun ↔ Kukup (Johor)', indo: ['karimun', 'krm_karimun'], luar: ['my_johor', 'my_jhr_kulai'], neg: 'my', biayaRp: 380000 },
    { id: 'dumai_melaka', nama: 'Pelabuhan Dumai ↔ Bandar Hilir Melaka', indo: ['dumai', 'dmi_dumaikota'], luar: ['my_melaka', 'my_mlk_tengah'], neg: 'my', biayaRp: 550000 },
    { id: 'belawan_penang', nama: 'Belawan (Medan) ↔ Swettenham Pier (Penang)', indo: ['medan', 'mdn_medanbelawan'], luar: ['my_penang', 'my_png_georgetown'], neg: 'my', biayaRp: 650000 },
    { id: 'tujoh', nama: 'Sungai Tujoh (Miri) ↔ Kuala Belait', luar: ['my_miri', 'my_mri_sibuti'], luar2: ['bn_belait', 'bn_bl_kbelait'], neg: 'my', neg2: 'bn', biayaRp: 0 },
    { id: 'pandaruan', nama: 'Pandaruan (Limbang) ↔ Bangar (Temburong)', luar: ['my_limbang', 'my_lmb_limbang'], luar2: ['bn_temburong', 'bn_tb_bangar'], neg: 'my', neg2: 'bn', biayaRp: 0 },
    { id: 'bkh_sadao', nama: 'ICQS Bukit Kayu Hitam ↔ Sadao/Danok (Thailand)', luar: ['my_kedah', 'my_kdh_kubangpasu'], luar2: ['th_songkhla', 'th_skl_sadao'], neg: 'my', neg2: 'th', biayaRp: 0 },
    { id: 'padangbesar', nama: 'ICQS Padang Besar (Perlis) ↔ Padang Besar (Thailand)', luar: ['my_perlis', 'my_pls_padangbesar'], luar2: ['th_songkhla', 'th_skl_sadao'], neg: 'my', neg2: 'th', biayaRp: 0 },
    { id: 'wangkelian', nama: 'Wang Kelian (Perlis) ↔ Wang Prachan (Satun)', luar: ['my_perlis', 'my_pls_padangbesar'], luar2: ['th_satun', 'th_stn_khuandon'], neg: 'my', neg2: 'th', biayaRp: 0 },
    { id: 'betong', nama: 'ICQS Bukit Berapit (Perak) ↔ Betong (Yala)', luar: ['my_perak', 'my_prk_kkangsar'], luar2: ['th_yala', 'th_yla_betong'], neg: 'my', neg2: 'th', biayaRp: 0 },
    { id: 'rantaupanjang', nama: 'ICQS Rantau Panjang ↔ Su-ngai Kolok (Narathiwat)', luar: ['my_kelantan', 'my_kln_pasirmas'], luar2: ['th_narathiwat', 'th_nrw_kolok'], neg: 'my', neg2: 'th', biayaRp: 0 },
    { id: 'maesot_myawaddy', nama: 'Jembatan Persahabatan Mae Sot ↔ Myawaddy (AH1)', luar: ['th_tak', 'th_tak_maesot'], luar2: ['mm_kayin', 'mm_kyn_myawaddy'], neg: 'th', neg2: 'mm', biayaRp: 0 },
    { id: 'maesai_tachileik', nama: 'Pos Mae Sai (Chiang Rai) ↔ Tachileik (Shan)', luar: ['th_chiangrai', 'th_cei_maesai'], luar2: ['mm_shan', 'mm_shn_tachileik'], neg: 'th', neg2: 'mm', biayaRp: 0 },
    { id: 'tamu_moreh', nama: 'Pos Tamu (Sagaing) ↔ Moreh ICP (Manipur AH1)', luar: ['mm_sagaing', 'mm_sgg_kalay'], luar2: ['in_manipur', 'in_mn_moreh'], neg: 'mm', neg2: 'in', biayaRp: 0 },
    { id: 'maungdaw_teknaf', nama: 'Maungdaw (Rakhine) ↔ Teknaf Land Port (Bangladesh)', luar: ['mm_rakhine', 'mm_rkh_maungdaw'], luar2: ['bd_chattogram', 'bd_ctg_coxs'], neg: 'mm', neg2: 'bd', biayaRp: 0 },
    { id: 'benapole_petrapole', nama: 'Benapole (Bangladesh) ↔ Petrapole ICP (Kolkata AH1)', luar: ['bd_khulna', 'bd_khl_benapole'], luar2: ['in_westbengal', 'in_wb_kolkata'], neg: 'bd', neg2: 'in', biayaRp: 0 },
    { id: 'tamabil_dawki', nama: 'Tamabil (Sylhet) ↔ Dawki ICP (Meghalaya)', luar: ['bd_sylhet', 'bd_syl_kota'], luar2: ['in_meghalaya', 'in_ml_shillong'], neg: 'bd', neg2: 'in', biayaRp: 0 },
    { id: 'banglabandha_siliguri', nama: 'Banglabandha (Rangpur) ↔ Phulbari (Siliguri)', luar: ['bd_rangpur', 'bd_rng_kota'], luar2: ['in_westbengal', 'in_wb_siliguri'], neg: 'bd', neg2: 'in', biayaRp: 0 },
    { id: 'attari_wagah', nama: 'Attari ICP (Amritsar) ↔ Wagah Border (Lahore AH1)', luar: ['in_punjab', 'in_pb_amritsar'], luar2: ['pk_lahore', 'pk_lhr_wagah'], neg: 'in', neg2: 'pk', biayaRp: 0 },
    { id: 'taftan_mirjaveh', nama: 'Taftan (Pakistan) ↔ Mirjaveh Border (Zahedan Iran AH2)', luar: ['pk_dalbandin', 'pk_dlb_taftan'], luar2: ['ir_zahedan', 'ir_zah_mirjaveh'], neg: 'pk', neg2: 'ir', biayaRp: 0 },
    { id: 'rimdan_chabahar', nama: 'Gabd–Rimdan (Gwadar) ↔ Chabahar Border (Iran)', luar: ['pk_gwadar', 'pk_gwd_turbat'], luar2: ['ir_chabahar', 'ir_chb_pelabuhan'], neg: 'pk', neg2: 'ir', biayaRp: 0 },
    { id: 'shalamcheh', nama: 'Pos Shalamcheh (Ahvaz/Khorramshahr) ↔ Basra (Irak)', luar: ['ir_ahvaz', 'ir_awz_shalamcheh'], luar2: ['iq_basra', 'iq_bsr_kota'], neg: 'ir', neg2: 'iq', biayaRp: 0 },
    { id: 'mehran_zurbatiyah', nama: 'Pos Mehran (Ilam) ↔ Zurbatiyah / Wasit (Irak)', luar: ['ir_kermanshah', 'ir_ksh_ilam'], luar2: ['iq_maysan', 'iq_mys_amarah'], neg: 'ir', neg2: 'iq', biayaRp: 0 },
    { id: 'khosravi', nama: 'Pos Khosravi (Kermanshah) ↔ Al-Muntheriya / Baghdad', luar: ['ir_kermanshah', 'ir_ksh_kota'], luar2: ['iq_baghdad', 'iq_bgw_diyala'], neg: 'ir', neg2: 'iq', biayaRp: 0 },
    { id: 'arar_nukhaib', nama: 'Jadidat Arar (Al-Anbar Irak) ↔ Arar (Arab Saudi)', luar: ['iq_anbar', 'iq_anb_arar'], luar2: ['sa_hudud', 'sa_hd_arar'], neg: 'iq', neg2: 'sa', biayaRp: 0 },
    { id: 'safwan_abdali', nama: 'Safwan (Basra Irak) ↔ Al-Abdali Border (Kuwait)', luar: ['iq_basra', 'iq_bsr_safwan'], luar2: ['kw_kuwait', 'kw_kwi_kota'], neg: 'iq', neg2: 'kw', biayaRp: 0 },
    { id: 'nuwaiseeb_khafji', nama: 'Al-Nuwaiseeb (Kuwait) ↔ Al-Khafji (Arab Saudi)', luar: ['kw_kuwait', 'kw_kwi_selatan'], luar2: ['sa_sharqiyah', 'sa_shq_jubail'], neg: 'kw', neg2: 'sa', biayaRp: 0 },
    { id: 'salmi_raqi', nama: 'Al-Salmi (Kuwait) ↔ Al-Raqi / Hafr Al-Batin (Arab Saudi)', luar: ['kw_kuwait', 'kw_kwi_selatan'], luar2: ['sa_sharqiyah', 'sa_shq_hafr'], neg: 'kw', neg2: 'sa', biayaRp: 0 },
    { id: 'trebil_karamah', nama: 'Trebil (Al-Anbar Irak) ↔ Al-Karamah (Yordania)', luar: ['iq_anbar', 'iq_anb_trebil'], luar2: ['jo_amman', 'jo_amm_kota'], neg: 'iq', neg2: 'jo', biayaRp: 0 },
    { id: 'omari_haditha', nama: 'Al-Omari (Yordania) ↔ Al-Haditha / Al-Jawf (Arab Saudi)', luar: ['jo_amman', 'jo_amm_kota'], luar2: ['sa_jawf', 'sa_jf_qurayyat'], neg: 'jo', neg2: 'sa', biayaRp: 0 },
    { id: 'mudawwara_halat', nama: 'Al-Mudawwara (Yordania) ↔ Halat Ammar / Tabuk (Arab Saudi)', luar: ['jo_amman', 'jo_amm_selatan'], luar2: ['sa_tabuk', 'sa_tb_kota'], neg: 'jo', neg2: 'sa', biayaRp: 0 },
    { id: 'motaain', nama: 'PLBN Motaain (Belu) ↔ Batugade', indo: ['belu', 'blu_tasifetotimur'], luar: ['tl_bobonaro', 'tl_bb_balibo'], neg: 'tl', biayaRp: 0 },
    { id: 'motamasin', nama: 'PLBN Motamasin (Malaka) ↔ Salele', indo: ['malaka', 'mlk_kobalimatimur'], luar: ['tl_covalima', 'tl_cv_tilomar'], neg: 'tl', biayaRp: 0 },
    { id: 'wini', nama: 'PLBN Wini (TTU) ↔ Sakato (Oecusse)', indo: ['timortengahutara', 'ttu_insanautara'], luar: ['tl_oecusse', 'tl_oc_pantemacassar'], neg: 'tl', biayaRp: 0 },
    { id: 'nongkhai_vientiane', nama: 'Nong Khai ↔ Vientiane (Jembatan Persahabatan I Laos)', luar: ['th_nongkhai', 'th_nki_mueang'], luar2: ['la_vientiane', 'la_vte_kota'], neg: 'th', neg2: 'la', biayaRp: 0 },
    { id: 'chiangkong_huayxai', nama: 'Chiang Khong ↔ Huay Xai (Bokeo Laos)', luar: ['th_chiangrai', 'th_cei_maesai'], luar2: ['la_bokeo', 'la_bok_huayxai'], neg: 'th', neg2: 'la', biayaRp: 0 },
    { id: 'shan_luangnamtha', nama: 'Tachileik (Shan Myanmar) ↔ Luang Namtha (Laos)', luar: ['mm_shan', 'mm_shn_tachileik'], luar2: ['la_luangnamtha', 'la_lnt_kota'], neg: 'mm', neg2: 'la', biayaRp: 0 },
    { id: 'veunkham_stungtreng', nama: 'Veun Kham (Laos Selatan) ↔ Trapeang Kriel (Kamboja)', luar: ['la_champasak', 'la_cps_siphandon'], luar2: ['kh_stungtreng', 'kh_stg_kota'], neg: 'la', neg2: 'kh', biayaRp: 0 },
    { id: 'mukdahan_savannakhet', nama: 'Jembatan Persahabatan II Mukdahan ↔ Savannakhet (Laos AH16)', luar: ['th_mukdahan', 'th_mdh_mueang'], luar2: ['la_savannakhet', 'la_svk_kota'], neg: 'th', neg2: 'la', biayaRp: 0 },
    { id: 'nakhonphanom_thakhek', nama: 'Jembatan Persahabatan III Nakhon Phanom ↔ Thakhek (Laos)', luar: ['th_nakhonphanom', 'th_npm_mueang'], luar2: ['la_khammouane', 'la_khm_kota'], neg: 'th', neg2: 'la', biayaRp: 0 },
    { id: 'chongmek_pakse', nama: 'Chong Mek (Ubon Ratchathani) ↔ Vang Tao / Pakse (Laos)', luar: ['th_ubon', 'th_ubn_mueang'], luar2: ['la_champasak', 'la_cps_kota'], neg: 'th', neg2: 'la', biayaRp: 0 },
    { id: 'aranyaprathet_poipet', nama: 'Aranyaprathet (Sa Kaeo Thailand) ↔ Poipet (Kamboja AH1)', luar: ['th_sakaeo', 'th_skw_mueang'], luar2: ['kh_banteaymeanchey', 'kh_bmc_poipet'], neg: 'th', neg2: 'kh', biayaRp: 0 },
    { id: 'trat_kohkong', nama: 'Hat Lek (Trat Thailand) ↔ Cham Yeam (Koh Kong Kamboja)', luar: ['th_trat', 'th_trt_mueang'], luar2: ['kh_kohkong', 'kh_kkz_kota'], neg: 'th', neg2: 'kh', biayaRp: 0 },
    { id: 'bavet_mocbai', nama: 'Bavet (Kamboja) ↔ Moc Bai (Ho Chi Minh Vietnam AH1)', luar: ['kh_svayrieng', 'kh_svr_bavet'], luar2: ['vn_hcmc', 'vn_sgn_tayninh'], neg: 'kh', neg2: 'vn', biayaRp: 0 },
    { id: 'prekchak_hatien', nama: 'Prek Chak (Kampot Kamboja) ↔ Ha Tien (Vietnam)', luar: ['kh_kampot', 'kh_kmp_kota'], luar2: ['vn_kiengiang', 'vn_pqc_kota'], neg: 'kh', neg2: 'vn', biayaRp: 0 },
    { id: 'dansavanh_laobao', nama: 'Dansavanh (Savannakhet Laos) ↔ Lao Bao (Vietnam AH16)', luar: ['la_savannakhet', 'la_svk_kota'], luar2: ['vn_quangbinh', 'vn_qbh_kota'], neg: 'la', neg2: 'vn', biayaRp: 0 },
    { id: 'cautreo_laksao', nama: 'Lak Sao (Bolikhamxay Laos) ↔ Cau Treo (Vinh Vietnam)', luar: ['la_bolikhamxay', 'la_blx_kota'], luar2: ['vn_nghean', 'vn_nga_vinh'], neg: 'la', neg2: 'vn', biayaRp: 0 },
    { id: 'taytrang_dienbien', nama: 'Luang Prabang (Laos) ↔ Tay Trang (Dien Bien Phu Vietnam)', luar: ['la_luangprabang', 'la_lpb_kota'], luar2: ['vn_dienbien', 'vn_dbp_kota'], neg: 'la', neg2: 'vn', biayaRp: 0 },
    { id: 'bitung_davao', nama: 'Pelabuhan Bitung (Sulut) ↔ Davao Sasa Wharf (RoRo Filipina)', indo: ['bitung', 'btg_madidir'], luar: ['ph_davao', 'ph_dvo_kota'], neg: 'ph', biayaRp: 1250000 },
    { id: 'sandakan_zamboanga', nama: 'Pelabuhan Sandakan (Sabah) ↔ Zamboanga (Feri Laut Sulu Filipina)', luar: ['my_sandakan', 'my_sdk_sandakan'], luar2: ['ph_zamboanga', 'ph_zmb_kota'], neg: 'my', neg2: 'ph', biayaRp: 850000 },
    { id: 'khobar_bahrain', nama: 'King Fahd Causeway (Khobar Saudi ↔ Manama Bahrain)', luar: ['sa_sharqiyah', 'sa_shq_dammam'], luar2: ['bh_manama', 'bh_bah_causeway'], neg: 'sa', neg2: 'bh', biayaRp: 0 },
    { id: 'salwa_abusamra', nama: 'Salwa (Al-Ahsa Saudi) ↔ Abu Samra (Qatar)', luar: ['sa_sharqiyah', 'sa_shq_batha'], luar2: ['qa_doha', 'qa_doh_salwa'], neg: 'sa', neg2: 'qa', biayaRp: 0 },
    { id: 'batha_ghuwaifat', nama: 'Batha (Al-Ahsa Saudi) ↔ Al-Ghuwaifat (Abu Dhabi UEA)', luar: ['sa_sharqiyah', 'sa_shq_batha'], luar2: ['ae_abudhabi', 'ae_auh_dhafra'], neg: 'sa', neg2: 'ae', biayaRp: 0 },
    { id: 'ramlat_khaliya', nama: 'Rub\' al-Khali Gate (Saudi ↔ Ibri/Muscat Oman)', luar: ['sa_sharqiyah', 'sa_shq_batha'], luar2: ['om_muscat', 'om_mct_sohar'], neg: 'sa', neg2: 'om', biayaRp: 0 },
    { id: 'alain_buraimi', nama: 'Khatm Al-Shiklah (Al Ain UEA) ↔ Al-Buraimi (Oman)', luar: ['ae_abudhabi', 'ae_auh_alain'], luar2: ['om_muscat', 'om_mct_sohar'], neg: 'ae', neg2: 'om', biayaRp: 0 },
    { id: 'hatta_sohar', nama: 'Hatta Gate (Dubai UEA) ↔ Sohar (Oman)', luar: ['ae_dubai', 'ae_dxb_jebelali'], luar2: ['om_muscat', 'om_mct_sohar'], neg: 'ae', neg2: 'om', biayaRp: 0 },
    { id: 'tuwal_haradh', nama: 'Al-Tuwal (Jazan Saudi) ↔ Haradh (Yaman)', luar: ['sa_jazan', 'sa_jz_kota'], luar2: ['ye_sanaa', 'ye_sah_kota'], neg: 'sa', neg2: 'ye', biayaRp: 0 },
    { id: 'wadiah_sharurah', nama: 'Al-Wadiah (Sharurah Saudi ↔ Hadhramaut Yaman)', luar: ['sa_najran', 'sa_nj_sharurah'], luar2: ['ye_aden', 'ye_ade_tarim'], neg: 'sa', neg2: 'ye', biayaRp: 0 },
    { id: 'sarfait_mahrah', nama: 'Sarfait (Dhofar Oman) ↔ Al-Ghaydah (Yaman)', luar: ['om_salalah', 'om_sll_kota'], luar2: ['ye_aden', 'ye_ade_kota'], neg: 'om', neg2: 'ye', biayaRp: 0 },
    { id: 'huunghi_pingxiang', nama: 'Huu Nghi (Vietnam) ↔ Pingxiang (Guangxi Tiongkok)', luar: ['vn_hanoi', 'vn_han_kota'], luar2: ['cn_guangxi', 'cn_gx_pingxiang'], neg: 'vn', neg2: 'cn', biayaRp: 0 },
    { id: 'boten_mohan', nama: 'Boten (Laos) ↔ Mohan (Yunnan Tiongkok)', luar: ['la_luangnamtha', 'la_lnt_kota'], luar2: ['cn_yunnan', 'cn_yn_mohan'], neg: 'la', neg2: 'cn', biayaRp: 0 },
    { id: 'muse_ruili', nama: 'Muse (Myanmar) ↔ Ruili Jiegao (Yunnan Tiongkok)', luar: ['mm_shan', 'mm_shn_muse'], luar2: ['cn_yunnan', 'cn_yn_mohan'], neg: 'mm', neg2: 'cn', biayaRp: 0 },
    { id: 'khunjerab_pass', nama: 'Sost (Gilgit Pakistan) ↔ Khunjerab / Tashkurgan (Xinjiang Tiongkok)', luar: ['pk_gilgit', 'pk_gb_gilgit'], luar2: ['cn_xinjiang', 'cn_xj_kashgar'], neg: 'pk', neg2: 'cn', biayaRp: 0 },
    { id: 'sz_hk', nama: 'Shenzhen Bay / Lok Ma Chau ↔ Hong Kong', luar: ['cn_guangdong', 'cn_gd_shenzhen'], luar2: ['hk_hongkong', 'hk_hkg_kota'], neg: 'cn', neg2: 'hk', biayaRp: 0 },
    { id: 'zh_mo', nama: 'Gongbei (Zhuhai Tiongkok) ↔ Makau', luar: ['cn_guangdong', 'cn_gd_shenzhen'], luar2: ['mo_macau', 'mo_mfm_kota'], neg: 'cn', neg2: 'mo', biayaRp: 0 },
    { id: 'hzmb_hk_mo', nama: 'Jembatan HZMB (Hong Kong ↔ Makau)', luar: ['hk_hongkong', 'hk_hkg_kota'], luar2: ['mo_macau', 'mo_mfm_kota'], neg: 'hk', neg2: 'mo', biayaRp: 135000 },
    { id: 'xiamen_keelung', nama: 'Feri RoRo Xiamen (Tiongkok) ↔ Keelung (Taiwan)', luar: ['cn_fujian', 'cn_fj_xiamen'], luar2: ['tw_taipei', 'tw_tpe_kota'], neg: 'cn', neg2: 'tw', biayaRp: 380000 },
    { id: 'qingdao_incheon', nama: 'Feri RoRo Qingdao (Tiongkok) ↔ Incheon (Korea Selatan)', luar: ['cn_shandong', 'cn_sd_qingdao'], luar2: ['kr_seoul', 'kr_sel_incheon'], neg: 'cn', neg2: 'kr', biayaRp: 650000 },
    { id: 'busan_fukuoka', nama: 'Feri RoRo Busan (Korea Selatan) ↔ Hakata Fukuoka (Jepang)', luar: ['kr_busan', 'kr_pus_kota'], luar2: ['jp_fukuoka', 'jp_fuk_kota'], neg: 'kr', neg2: 'jp', biayaRp: 550000 },
    { id: 'shanghai_osaka', nama: 'Feri RoRo Shanghai (Tiongkok) ↔ Osaka Nanko (Jepang)', luar: ['cn_shanghai', 'cn_sh_kota'], luar2: ['jp_osaka', 'jp_osa_kota'], neg: 'cn', neg2: 'jp', biayaRp: 950000 },
    { id: 'khorgos_kz', nama: 'Khorgos ICBC (Xinjiang Tiongkok) ↔ Almaty (Kazakhstan)', luar: ['cn_xinjiang', 'cn_xj_urumqi'], luar2: ['kz_almaty', 'kz_ala_kota'], neg: 'cn', neg2: 'kz', biayaRp: 0 },
    { id: 'irkeshtam_kg', nama: 'Irkeshtam Pass (Kashgar Tiongkok) ↔ Osh/Bishkek (Kirgizstan)', luar: ['cn_xinjiang', 'cn_xj_kashgar'], luar2: ['kg_bishkek', 'kg_fru_kota'], neg: 'cn', neg2: 'kg', biayaRp: 0 },
    { id: 'korday_kz_kg', nama: 'Pos Korday (Almaty Kazakhstan) ↔ Bishkek (Kirgizstan)', luar: ['kz_almaty', 'kz_ala_kota'], luar2: ['kg_bishkek', 'kg_fru_kota'], neg: 'kz', neg2: 'kg', biayaRp: 0 },
    { id: 'osh_tashkent', nama: 'Pos Dustlik (Osh Kirgizstan) ↔ Andijan/Tashkent (Uzbekistan)', luar: ['kg_bishkek', 'kg_fru_kota'], luar2: ['uz_tashkent', 'uz_tas_kota'], neg: 'kg', neg2: 'uz', biayaRp: 0 },
    { id: 'pamir_osh_tj', nama: 'Pamir Highway (Osh Kirgizstan) ↔ Khorog/Dushanbe (Tajikistan)', luar: ['kg_bishkek', 'kg_fru_kota'], luar2: ['tj_dushanbe', 'tj_dyu_kota'], neg: 'kg', neg2: 'tj', biayaRp: 0 },
    { id: 'farap_uz_tm', nama: 'Alat/Farap (Bukhara Uzbekistan) ↔ Ashgabat (Turkmenistan)', luar: ['uz_tashkent', 'uz_tas_kota'], luar2: ['tm_ashgabat', 'tm_asb_kota'], neg: 'uz', neg2: 'tm', biayaRp: 0 },
    { id: 'sarakhs_tm_ir', nama: 'Pos Sarakhs/Bajgiran (Turkmenistan) ↔ Mashhad (Iran)', luar: ['tm_ashgabat', 'tm_asb_kota'], luar2: ['ir_mashhad', 'ir_mhd_kota'], neg: 'tm', neg2: 'ir', biayaRp: 0 },
    { id: 'torkham_pk_af', nama: 'Torkham (Peshawar Pakistan) ↔ Jalalabad/Kabul (Afghanistan)', luar: ['pk_peshawar', 'pk_pew_pusat'], luar2: ['af_kabul', 'af_kbl_kota'], neg: 'pk', neg2: 'af', biayaRp: 0 },
    { id: 'islamqala_af_ir', nama: 'Islam Qala (Herat Afghanistan) ↔ Mashhad (Iran)', luar: ['af_kabul', 'af_kbl_kota'], luar2: ['ir_mashhad', 'ir_mhd_kota'], neg: 'af', neg2: 'ir', biayaRp: 0 },
    { id: 'raxaul_birgunj', nama: 'Raxaul (Bihar India) ↔ Birgunj/Kathmandu (Nepal)', luar: ['in_bihar', 'in_br_patna'], luar2: ['np_kathmandu', 'np_ktm_birgunj'], neg: 'in', neg2: 'np', biayaRp: 0 },
    { id: 'jaigaon_phuentsholing', nama: 'Jaigaon (West Bengal India) ↔ Phuentsholing/Thimphu (Bhutan)', luar: ['in_westbengal', 'in_wb_siliguri'], luar2: ['bt_thimphu', 'bt_pbh_kota'], neg: 'in', neg2: 'bt', biayaRp: 0 },
    { id: 'rameswaram_talaimannar', nama: 'Feri Rameswaram (India) ↔ Talaimannar/Colombo (Sri Lanka)', luar: ['in_tamilnadu', 'in_tn_chn'], luar2: ['lk_colombo', 'lk_cmb_jaffna'], neg: 'in', neg2: 'lk', biayaRp: 220000 },
    { id: 'kochi_male', nama: 'Kapal Kochi (India) ↔ Malé (Maladewa)', luar: ['in_kerala', 'in_kl_kochi'], luar2: ['mv_male', 'mv_mle_kota'], neg: 'in', neg2: 'mv', biayaRp: 650000 },
    { id: 'colombo_male', nama: 'Kapal Colombo (Sri Lanka) ↔ Malé (Maladewa)', luar: ['lk_colombo', 'lk_cmb_kota'], luar2: ['mv_male', 'mv_mle_kota'], neg: 'lk', neg2: 'mv', biayaRp: 680000 },
    { id: 'jaber_nasib', nama: 'Jaber (Yordania) ↔ Nasib/Damaskus (Suriah)', luar: ['jo_amman', 'jo_amm_kota'], luar2: ['sy_damaskus', 'sy_dam_kota'], neg: 'jo', neg2: 'sy', biayaRp: 0 },
    { id: 'masnaa_sy_lb', nama: 'Jdeidet Yabous (Suriah) ↔ Masnaa/Beirut (Lebanon)', luar: ['sy_damaskus', 'sy_dam_kota'], luar2: ['lb_beirut', 'lb_bey_kota'], neg: 'sy', neg2: 'lb', biayaRp: 0 },
    { id: 'allenby_ps', nama: 'King Hussein Bridge (Yordania) ↔ Jericho/Al-Quds (Palestina)', luar: ['jo_amman', 'jo_amm_kota'], luar2: ['ps_palestina', 'ps_qud_kota'], neg: 'jo', neg2: 'ps', biayaRp: 0 },
    { id: 'astara_ir_az', nama: 'Astara (Rasht Iran) ↔ Astara/Baku (Azerbaijan)', luar: ['ir_rasht', 'ir_rst_kota'], luar2: ['az_baku', 'az_bak_kota'], neg: 'ir', neg2: 'az', biayaRp: 0 },
    { id: 'nordooz_ir_am', nama: 'Nordooz (Tabriz Iran) ↔ Meghri/Yerevan (Armenia)', luar: ['ir_tabriz', 'ir_tbz_kota'], luar2: ['am_yerevan', 'am_evn_kota'], neg: 'ir', neg2: 'am', biayaRp: 0 },
    { id: 'redbridge_az_ge', nama: 'Red Bridge (Azerbaijan) ↔ Tbilisi (Georgia)', luar: ['az_baku', 'az_bak_kota'], luar2: ['ge_tbilisi', 'ge_tbs_kota'], neg: 'az', neg2: 'ge', biayaRp: 0 },
    { id: 'sadakhlo_am_ge', nama: 'Bagratashen (Armenia) ↔ Sadakhlo/Tbilisi (Georgia)', luar: ['am_yerevan', 'am_evn_kota'], luar2: ['ge_tbilisi', 'ge_tbs_kota'], neg: 'am', neg2: 'ge', biayaRp: 0 },
    { id: 'erlian_zamyn', nama: 'Erlian (Beijing Tiongkok) ↔ Zamyn-Üüd/Ulaanbaatar (Mongolia)', luar: ['cn_beijing', 'cn_bj_kota'], luar2: ['mn_ulaanbaatar', 'mn_uln_kota'], neg: 'cn', neg2: 'mn', biayaRp: 0 },
    { id: 'dandong_sinuiju', nama: 'Dandong (Tiongkok) ↔ Sinuiju/Pyongyang (Korea Utara)', luar: ['cn_beijing', 'cn_bj_kota'], luar2: ['kp_pyongyang', 'kp_fnj_kota'], neg: 'cn', neg2: 'kp', biayaRp: 0 },
    { id: 'jakarta_christmas', nama: 'Pelabuhan Tanjung Priok (Jakarta) ↔ Pulau Christmas', indo: ['jakarta', 'jkt_utara'], luar: ['cx_christmas', 'cx_xch_kota'], neg: 'cx', biayaRp: 550000 },
    { id: 'christmas_cocos', nama: 'Pulau Christmas ↔ Kepulauan Cocos (Keeling)', luar: ['cx_christmas', 'cx_xch_kota'], luar2: ['cc_cocos', 'cc_cck_kota'], neg: 'cx', neg2: 'cc', biayaRp: 620000 },
    { id: 'bazargan_gurbulak', nama: 'Bazargan (Tabriz Iran) ↔ Gürbulak/Van (Turki)', luar: ['ir_tabriz', 'ir_tbz_kota'], luar2: ['tr_van', 'tr_van_dogu'], neg: 'ir', neg2: 'tr', biayaRp: 0 },
    { id: 'sarpi_ge_tr', nama: 'Sarpi (Batumi Georgia) ↔ Trabzon/Van (Turki)', luar: ['ge_tbilisi', 'ge_tbs_kota'], luar2: ['tr_van', 'tr_van_trabzon'], neg: 'ge', neg2: 'tr', biayaRp: 0 },
    { id: 'habur_iq_tr', nama: 'Ibrahim Khalil (Mosul Irak) ↔ Habur/Van (Turki)', luar: ['iq_mosul', 'iq_ebl_mosul'], luar2: ['tr_van', 'tr_van_dogu'], neg: 'iq', neg2: 'tr', biayaRp: 0 },
    { id: 'tasucu_kyrenia', nama: 'Feri Taşucu (Mersin Turki) ↔ Kyrenia/Nicosia (Siprus)', luar: ['tr_ankara', 'tr_ank_mersin'], luar2: ['cy_nicosia', 'cy_nic_kota'], neg: 'tr', neg2: 'cy', biayaRp: 280000 },
    { id: 'kapikule_bg', nama: 'Kapıkule (Edirne Turki) ↔ Kapitan Andreevo/Sofia (Bulgaria)', luar: ['tr_istanbul', 'tr_ist_edirne'], luar2: ['bg_sofia', 'bg_sof_kota'], neg: 'tr', neg2: 'bg', biayaRp: 0 },
    { id: 'ipsala_kipi', nama: 'İpsala (Edirne Turki) ↔ Kipi/Athena (Yunani)', luar: ['tr_istanbul', 'tr_ist_edirne'], luar2: ['gr_athena', 'gr_ath_thessaloniki'], neg: 'tr', neg2: 'gr', biayaRp: 0 },
    { id: 'ruse_giurgiu', nama: 'Ruse (Bulgaria) ↔ Giurgiu/Bukares (Rumania)', luar: ['bg_sofia', 'bg_sof_varna'], luar2: ['ro_bukares', 'ro_buh_kota'], neg: 'bg', neg2: 'ro', biayaRp: 0 },
    { id: 'kalotina_gradina', nama: 'Kalotina (Sofia Bulgaria) ↔ Gradina/Belgrade (Serbia)', luar: ['bg_sofia', 'bg_sof_kota'], luar2: ['rs_beograd', 'rs_beg_kota'], neg: 'bg', neg2: 'rs', biayaRp: 0 },
    { id: 'evzoni_mk', nama: 'Evzoni (Thessaloniki Yunani) ↔ Skopje (Makedonia Utara)', luar: ['gr_athena', 'gr_ath_thessaloniki'], luar2: ['mk_skopje', 'mk_skp_kota'], neg: 'gr', neg2: 'mk', biayaRp: 0 },
    { id: 'tabanovce_rs_mk', nama: 'Tabanovce (Makedonia) ↔ Preševo/Belgrade (Serbia)', luar: ['mk_skopje', 'mk_skp_kota'], luar2: ['rs_beograd', 'rs_beg_kota'], neg: 'mk', neg2: 'rs', biayaRp: 0 },
    { id: 'qafethane_mk_al', nama: 'Qafë Thanë (Ohrid Makedonia) ↔ Tirana (Albania)', luar: ['mk_skopje', 'mk_skp_kota'], luar2: ['al_tirana', 'al_tia_kota'], neg: 'mk', neg2: 'al', biayaRp: 0 },
    { id: 'hanihotit_al_me', nama: 'Hani i Hotit (Albania) ↔ Podgorica (Montenegro)', luar: ['al_tirana', 'al_tia_kota'], luar2: ['me_podgorica', 'me_tgd_kota'], neg: 'al', neg2: 'me', biayaRp: 0 },
    { id: 'dobrakovo_rs_me', nama: 'Dobrakovo (Serbia) ↔ Podgorica (Montenegro)', luar: ['rs_beograd', 'rs_beg_kota'], luar2: ['me_podgorica', 'me_tgd_kota'], neg: 'rs', neg2: 'me', biayaRp: 0 },
    { id: 'zvornik_rs_ba', nama: 'Zvornik (Belgrade Serbia) ↔ Sarajevo (Bosnia)', luar: ['rs_beograd', 'rs_beg_kota'], luar2: ['ba_sarajevo', 'ba_sjj_kota'], neg: 'rs', neg2: 'ba', biayaRp: 0 },
    { id: 'batrovci_rs_hr', nama: 'Batrovci (Serbia) ↔ Bajakovo/Zagreb (Kroasia)', luar: ['rs_beograd', 'rs_beg_kota'], luar2: ['hr_zagreb', 'hr_zag_kota'], neg: 'rs', neg2: 'hr', biayaRp: 0 },
    { id: 'bregana_hr_si', nama: 'Bregana (Zagreb Kroasia) ↔ Obrežje/Ljubljana (Slovenia)', luar: ['hr_zagreb', 'hr_zag_kota'], luar2: ['si_ljubljana', 'si_lju_kota'], neg: 'hr', neg2: 'si', biayaRp: 0 },
    { id: 'horgos_rs_hu', nama: 'Horgoš (Serbia) ↔ Röszke/Budapest (Hungaria)', luar: ['rs_beograd', 'rs_beg_kota'], luar2: ['hu_budapest', 'hu_bud_kota'], neg: 'rs', neg2: 'hu', biayaRp: 0 },
    { id: 'hegyeshalom_hu_at', nama: 'Hegyeshalom (Hungaria) ↔ Nickelsdorf/Vienna (Austria)', luar: ['hu_budapest', 'hu_bud_kota'], luar2: ['at_wina', 'at_vie_kota'], neg: 'hu', neg2: 'at', biayaRp: 0 },
    { id: 'sentilj_si_at', nama: 'Šentilj (Slovenia) ↔ Spielfeld/Vienna (Austria)', luar: ['si_ljubljana', 'si_lju_kota'], luar2: ['at_wina', 'at_vie_kota'], neg: 'si', neg2: 'at', biayaRp: 0 },
    { id: 'fernetti_si_it', nama: 'Fernetti (Slovenia) ↔ Trieste/Milano (Italia)', luar: ['si_ljubljana', 'si_lju_kota'], luar2: ['it_milano', 'it_mil_kota'], neg: 'si', neg2: 'it', biayaRp: 0 },
    { id: 'wina_bratislava', nama: 'Berg (Vienna Austria) ↔ Bratislava (Slovakia)', luar: ['at_wina', 'at_vie_kota'], luar2: ['sk_bratislava', 'sk_bts_kota'], neg: 'at', neg2: 'sk', biayaRp: 0 },
    { id: 'mikulov_at_cz', nama: 'Mikulov (Austria) ↔ Brno/Praha (Ceko)', luar: ['at_wina', 'at_vie_kota'], luar2: ['cz_praha', 'cz_prg_kota'], neg: 'at', neg2: 'cz', biayaRp: 0 },
    { id: 'dresden_cz_de', nama: 'Ústí nad Labem (Praha Ceko) ↔ Dresden/Berlin (Jerman)', luar: ['cz_praha', 'cz_prg_kota'], luar2: ['de_berlin', 'de_ber_kota'], neg: 'cz', neg2: 'de', biayaRp: 0 },
    { id: 'frankfurtoder_pl_de', nama: 'Świecko (Warsawa Polandia) ↔ Frankfurt/Oder–Berlin (Jerman)', luar: ['pl_warsawa', 'pl_waw_kota'], luar2: ['de_berlin', 'de_ber_kota'], neg: 'pl', neg2: 'de', biayaRp: 0 },
    { id: 'salzburg_de_at', nama: 'Walserberg (Salzburg Austria) ↔ Munich (Jerman)', luar: ['at_wina', 'at_vie_innsbruck'], luar2: ['de_munich', 'de_muc_kota'], neg: 'at', neg2: 'de', biayaRp: 0 },
    { id: 'lindau_de_ch', nama: 'Lindau (Munich Jerman) ↔ St. Margrethen/Zürich (Swiss)', luar: ['de_munich', 'de_muc_kota'], luar2: ['ch_zurich', 'ch_zrh_kota'], neg: 'de', neg2: 'ch', biayaRp: 0 },
    { id: 'sargans_ch_li', nama: 'Sargans (Zürich Swiss) ↔ Vaduz (Liechtenstein)', luar: ['ch_zurich', 'ch_zrh_kota'], luar2: ['li_vaduz', 'li_vad_kota'], neg: 'ch', neg2: 'li', biayaRp: 0 },
    { id: 'chiasso_ch_it', nama: 'Chiasso (Swiss) ↔ Como/Milano (Italia)', luar: ['ch_zurich', 'ch_zrh_kota'], luar2: ['it_milano', 'it_mil_kota'], neg: 'ch', neg2: 'it', biayaRp: 0 },
    { id: 'brenner_at_it', nama: 'Brenner Pass (Innsbruck Austria) ↔ Bolzano/Milano (Italia)', luar: ['at_wina', 'at_vie_innsbruck'], luar2: ['it_milano', 'it_mil_kota'], neg: 'at', neg2: 'it', biayaRp: 0 },
    { id: 'roma_vatikan', nama: 'Via della Conciliazione (Roma Italia) ↔ Kota Vatikan', luar: ['it_roma', 'it_rom_kota'], luar2: ['va_vatikan', 'va_vat_kota'], neg: 'it', neg2: 'va', biayaRp: 0 },
    { id: 'rimini_sanmarino', nama: 'Rimini (Italia) ↔ Dogana/San Marino', luar: ['it_milano', 'it_mil_kota'], luar2: ['sm_sanmarino', 'sm_sai_kota'], neg: 'it', neg2: 'sm', biayaRp: 0 },
    { id: 'pozzallo_malta', nama: 'Feri Pozzallo (Sisilia Italia) ↔ Valletta (Malta)', luar: ['it_roma', 'it_rom_sisilia'], luar2: ['mt_valletta', 'mt_mla_kota'], neg: 'it', neg2: 'mt', biayaRp: 340000 },
    { id: 'venlo_de_nl', nama: 'Cologne/Venlo (Jerman) ↔ Amsterdam (Belanda)', luar: ['de_munich', 'de_muc_frankfurt'], luar2: ['nl_amsterdam', 'nl_ams_kota'], neg: 'de', neg2: 'nl', biayaRp: 0 },
    { id: 'antwerp_nl_be', nama: 'Rotterdam (Belanda) ↔ Antwerp/Brussels (Belgia)', luar: ['nl_amsterdam', 'nl_ams_kota'], luar2: ['be_brussel', 'be_bru_kota'], neg: 'nl', neg2: 'be', biayaRp: 0 },
    { id: 'arlon_be_lu', nama: 'Arlon (Belgia) ↔ Luxembourg City (Luksemburg)', luar: ['be_brussel', 'be_bru_kota'], luar2: ['lu_luksemburg', 'lu_lux_kota'], neg: 'be', neg2: 'lu', biayaRp: 0 },
    { id: 'lille_be_fr', nama: 'Brussels (Belgia) ↔ Lille/Paris (Prancis)', luar: ['be_brussel', 'be_bru_kota'], luar2: ['fr_paris', 'fr_par_kota'], neg: 'be', neg2: 'fr', biayaRp: 0 },
    { id: 'ventimiglia_it_fr', nama: 'Milano/Ventimiglia (Italia) ↔ Nice/Marseille (Prancis)', luar: ['it_milano', 'it_mil_kota'], luar2: ['fr_marseille', 'fr_mrs_kota'], neg: 'it', neg2: 'fr', biayaRp: 0 },
    { id: 'nice_monako', nama: 'Nice (Prancis) ↔ Monte Carlo (Monako)', luar: ['fr_marseille', 'fr_mrs_kota'], luar2: ['mc_monako', 'mc_mcm_kota'], neg: 'fr', neg2: 'mc', biayaRp: 0 },
    { id: 'pasdelacasa_fr_ad', nama: 'Toulouse/Pas de la Casa (Prancis) ↔ Andorra', luar: ['fr_marseille', 'fr_mrs_kota'], luar2: ['ad_andorra', 'ad_and_kota'], neg: 'fr', neg2: 'ad', biayaRp: 0 },
    { id: 'laseu_ad_es', nama: 'Andorra ↔ La Seu d\'Urgell/Madrid (Spanyol)', luar: ['ad_andorra', 'ad_and_kota'], luar2: ['es_madrid', 'es_mad_kota'], neg: 'ad', neg2: 'es', biayaRp: 0 },
    { id: 'lajonquera_fr_es', nama: 'Perpignan (Prancis) ↔ La Jonquera/Barcelona–Madrid (Spanyol)', luar: ['fr_marseille', 'fr_mrs_kota'], luar2: ['es_madrid', 'es_mad_kota'], neg: 'fr', neg2: 'es', biayaRp: 0 },
    { id: 'badajoz_es_pt', nama: 'Badajoz (Spanyol) ↔ Elvas/Lisbon (Portugal)', luar: ['es_madrid', 'es_mad_kota'], luar2: ['pt_lisbon', 'pt_lis_kota'], neg: 'es', neg2: 'pt', biayaRp: 0 },
    { id: 'calais_dover', nama: 'Eurotunnel / Feri Calais (Prancis) ↔ Dover/London (Inggris)', luar: ['fr_paris', 'fr_par_kota'], luar2: ['gb_london', 'gb_lon_kota'], neg: 'fr', neg2: 'gb', biayaRp: 850000 },
    { id: 'holyhead_dublin', nama: 'Feri Holyhead (UK) ↔ Dublin Port (Irlandia)', luar: ['gb_london', 'gb_lon_kota'], luar2: ['ie_dublin', 'ie_dub_kota'], neg: 'gb', neg2: 'ie', biayaRp: 520000 },
    { id: 'padborg_de_dk', nama: 'Hamburg/Padborg (Jerman) ↔ Copenhagen (Denmark)', luar: ['de_berlin', 'de_ber_hamburg'], luar2: ['dk_kopenhagen', 'dk_cph_kota'], neg: 'de', neg2: 'dk', biayaRp: 0 },
    { id: 'oresund_dk_se', nama: 'Jembatan Øresund Copenhagen (Denmark) ↔ Malmö/Stockholm (Swedia)', luar: ['dk_kopenhagen', 'dk_cph_kota'], luar2: ['se_stockholm', 'se_sto_kota'], neg: 'dk', neg2: 'se', biayaRp: 95000 },
    { id: 'svinesund_se_no', nama: 'Svinesund (Swedia) ↔ Oslo (Norwegia)', luar: ['se_stockholm', 'se_sto_kota'], luar2: ['no_oslo', 'no_osl_kota'], neg: 'se', neg2: 'no', biayaRp: 0 },
    { id: 'stockholm_helsinki', nama: 'Feri Laut Baltik Stockholm (Swedia) ↔ Helsinki (Finlandia)', luar: ['se_stockholm', 'se_sto_kota'], luar2: ['fi_helsinki', 'fi_hel_kota'], neg: 'se', neg2: 'fi', biayaRp: 380000 },
    { id: 'hirtshals_iceland', nama: 'Feri Hirtshals (Denmark) ↔ Seyðisfjörður/Reykjavik (Islandia)', luar: ['dk_kopenhagen', 'dk_cph_kota'], luar2: ['is_reykjavik', 'is_rek_kota'], neg: 'dk', neg2: 'is', biayaRp: 1250000 },
    { id: 'suwalki_pl_lt', nama: 'Suwałki (Warsawa Polandia) ↔ Vilnius (Lituania)', luar: ['pl_warsawa', 'pl_waw_kota'], luar2: ['lt_vilnius', 'lt_vno_kota'], neg: 'pl', neg2: 'lt', biayaRp: 0 },
    { id: 'bauska_lt_lv', nama: 'Panevėžys (Lituania) ↔ Riga (Latvia)', luar: ['lt_vilnius', 'lt_vno_kota'], luar2: ['lv_riga', 'lv_rix_kota'], neg: 'lt', neg2: 'lv', biayaRp: 0 },
    { id: 'parnu_lv_ee', nama: 'Riga (Latvia) ↔ Tallinn (Estonia)', luar: ['lv_riga', 'lv_rix_kota'], luar2: ['ee_tallinn', 'ee_tll_kota'], neg: 'lv', neg2: 'ee', biayaRp: 0 },
    { id: 'tallinn_helsinki', nama: 'Feri Teluk Finlandia Tallinn (Estonia) ↔ Helsinki (Finlandia)', luar: ['ee_tallinn', 'ee_tll_kota'], luar2: ['fi_helsinki', 'fi_hel_kota'], neg: 'ee', neg2: 'fi', biayaRp: 220000 },
    { id: 'krakovets_pl_ua', nama: 'Krakovets (Polandia) ↔ Lviv/Kyiv (Ukraina)', luar: ['pl_warsawa', 'pl_waw_kota'], luar2: ['ua_kyiv', 'ua_iev_kota'], neg: 'pl', neg2: 'ua', biayaRp: 0 },
    { id: 'albita_ro_md', nama: 'Albița (Bukares Rumania) ↔ Leușeni/Chișinău (Moldova)', luar: ['ro_bukares', 'ro_buh_kota'], luar2: ['md_chisinau', 'md_kiv_kota'], neg: 'ro', neg2: 'md', biayaRp: 0 },
    { id: 'terespol_pl_by', nama: 'Terespol (Warsawa Polandia) ↔ Brest/Minsk (Belarus)', luar: ['pl_warsawa', 'pl_waw_kota'], luar2: ['by_minsk', 'by_msq_kota'], neg: 'pl', neg2: 'by', biayaRp: 0 },
    { id: 'orsha_by_ru', nama: 'Orsha (Minsk Belarus) ↔ Smolensk/Moskow (Rusia)', luar: ['by_minsk', 'by_msq_kota'], luar2: ['ru_moskow', 'ru_mow_kota'], neg: 'by', neg2: 'ru', biayaRp: 0 },
    { id: 'narva_ee_ru', nama: 'Narva (Estonia) ↔ Ivangorod/Moskow (Rusia)', luar: ['ee_tallinn', 'ee_tll_kota'], luar2: ['ru_moskow', 'ru_mow_kota'], neg: 'ee', neg2: 'ru', biayaRp: 0 },
    { id: 'kazbegi_ge_ru', nama: 'Kazbegi (Tbilisi Georgia) ↔ Vladikavkaz/Moskow (Rusia)', luar: ['ge_tbilisi', 'ge_tbs_kota'], luar2: ['ru_moskow', 'ru_mow_kota'], neg: 'ge', neg2: 'ru', biayaRp: 0 },
    { id: 'petropavl_kz_ru', nama: 'Astana/Petropavl (Kazakhstan) ↔ Omsk/Novosibirsk (Siberia Rusia)', luar: ['kz_astana', 'kz_nqz_kota'], luar2: ['ru_siberia', 'ru_ovb_kota'], neg: 'kz', neg2: 'ru', biayaRp: 0 },
    { id: 'kyakhta_mn_ru', nama: 'Altanbulag (Ulaanbaatar Mongolia) ↔ Kyakhta/Irkutsk (Siberia Rusia)', luar: ['mn_ulaanbaatar', 'mn_uln_kota'], luar2: ['ru_siberia', 'ru_ovb_kota'], neg: 'mn', neg2: 'ru', biayaRp: 0 }
  ];

  function siapkan(S) {
    if (!S) return null;
    if (!S.ln) S.ln = { neg: 'id', masuk: -1, batas: -1, ban: {} };
    if (!S.ln.ban) S.ln.ban = {};
    KODE_LN.forEach(function (k) { if (typeof S.ln.ban[k] !== 'number') S.ln.ban[k] = -1; });
    setAksesLn(S.ln.neg);
    return S.ln;
  }
  function negaraKab(kabId) {
    var m = String(kabId || '').match(/^(my|bn|tl|th|mm|la|kh|vn|ph|bd|in|pk|ir|iq|kw|jo|sa|ae|qa|bh|om|ye|cn|hk|mo|tw|kr|jp|kz|kg|uz|tm|tj|af|np|bt|lk|mv|sy|lb|ps|az|ge|am|mn|kp|cx|cc|tr|cy|gr|bg|ro|rs|mk|al|me|ba|hr|si|hu|at|cz|sk|pl|de|ch|li|it|va|sm|mt|nl|be|lu|fr|mc|ad|es|pt|gb|ie|dk|se|no|fi|is|lt|lv|ee|ua|md|by|ru|sg)_/);
    return m ? m[1] : 'id';
  }
  function punyaPaspor(S) { var R = g.KK_REAL && g.KK_REAL.siapkan(S); return !!(R && R.paspor && R.paspor.punya); }
  function lokSekarang(S) { return (g.KK_OJEK && g.KK_OJEK.lokasiSekarang) ? g.KK_OJEK.lokasiSekarang(S) : null; }
  function diLN(S) { var l = S && S.ln; return !!(l && l.neg && l.neg !== 'id'); }
  function mataAktif(S) { var i = infoMataUang(S); return i && i.mata !== 'IDR' ? i.mata : null; }
  function negaraAktif(S) {
    if (!S) return 'id';
    if (S.travel && S.travel.aktif) {
      var kTr = (S.travel.trip && S.travel.trip.ruas && S.travel.trip.simpul && S.travel.trip.simpul[S.travel.trip.idx]) || S.travel.di;
      var nTr = negaraKab(kTr);
      if (nTr && nTr !== 'id') return nTr;
      return 'id';
    }
    if (S.ojek && S.ojek.lokasi && S.ojek.lokasi.kabId) {
      var nOj = negaraKab(S.ojek.lokasi.kabId);
      if (nOj && nOj !== 'id') return nOj;
    }
    if (S.sg && S.sg.diSG) return 'sg';
    if (S.ln && S.ln.neg && S.ln.neg !== 'id') return S.ln.neg;
    if (S.kunjunganIstriLn && S.kunjunganIstriLn.negaraId && S.kunjunganIstriLn.negaraId !== 'id') return S.kunjunganIstriLn.negaraId;
    return 'id';
  }
  var NAMA_NEGARA_ID = {
    id: 'Indonesia', sg: 'Singapura', my: 'Malaysia', bn: 'Brunei Darussalam', tl: 'Timor-Leste',
    th: 'Thailand', mm: 'Myanmar', bd: 'Bangladesh', 'in': 'India',
    ph: 'Filipina', cn: 'Tiongkok', hk: 'Hong Kong', mo: 'Makau', tw: 'Taiwan', kr: 'Korea Selatan', jp: 'Jepang', kz: 'Kazakhstan', kg: 'Kirgizstan', uz: 'Uzbekistan', tm: 'Turkmenistan', tj: 'Tajikistan', af: 'Afghanistan', np: 'Nepal', bt: 'Bhutan', lk: 'Sri Lanka', mv: 'Maladewa', sy: 'Suriah', lb: 'Lebanon', ps: 'Palestina', az: 'Azerbaijan', ge: 'Georgia', am: 'Armenia', mn: 'Mongolia', kp: 'Korea Utara', cx: 'Pulau Christmas', cc: 'Kepulauan Cocos (Keeling)', au: 'Australia',
    ae: 'Uni Emirat Arab', qa: 'Qatar', bh: 'Bahrain', om: 'Oman', ye: 'Yaman', tr: 'Turki', cy: 'Siprus', gr: 'Yunani', bg: 'Bulgaria', ro: 'Rumania', rs: 'Serbia', mk: 'Makedonia Utara', al: 'Albania', me: 'Montenegro', ba: 'Bosnia & Herzegovina', hr: 'Kroasia', si: 'Slovenia', ru: 'Rusia', hu: 'Hungaria', at: 'Austria', cz: 'Ceko', sk: 'Slovakia', pl: 'Polandia', de: 'Jerman', ch: 'Swiss', li: 'Liechtenstein', it: 'Italia', va: 'Vatikan', sm: 'San Marino', mt: 'Malta',
    it: 'Italia', de: 'Jerman', es: 'Spanyol', nl: 'Belanda', be: 'Belgia', lu: 'Luksemburg', fr: 'Prancis', mc: 'Monako', ad: 'Andorra', es: 'Spanyol', pt: 'Portugal', gb: 'Inggris', ie: 'Irlandia', dk: 'Denmark', se: 'Swedia', no: 'Norwegia', fi: 'Finlandia', is: 'Islandia', lt: 'Lituania', lv: 'Latvia', ee: 'Estonia', ua: 'Ukraina', md: 'Moldova', by: 'Belarus', ru: 'Rusia', ca: 'Kanada', us: 'Amerika Serikat', br: 'Brasil', co: 'Kolombia',
    pk: 'Pakistan', ir: 'Iran', iq: 'Irak', kw: 'Kuwait', jo: 'Yordania', sa: 'Arab Saudi',
    la: 'Laos', kh: 'Kamboja', vn: 'Vietnam'
  };
  var KURS_DEF = { IDR: 1, SGD: 12460, MYR: 3860, BND: 12460, THB: 470, MMK: 7.7, BDT: 135, INR: 192, PKR: 58, IRR: 0.25, IQD: 12.4, KWD: 52600, JOD: 22850, SAR: 4320, AED: 4410, QAR: 4450, BHD: 42950, OMR: 42080, YER: 64, CNY: 2240, HKD: 2080, MOP: 2020, TWD: 505, KRW: 11.8, JPY: 108, KZT: 33, KGS: 186, UZS: 1.28, TMT: 4620, TJS: 1520, AFN: 228, NPR: 120, BTN: 192, LKR: 54, MVR: 1050, SYP: 1.2, LBP: 0.18, ILS: 4450, AZN: 9530, GEL: 5850, AMD: 41.5, MNT: 4.7, KPW: 18, AUD: 10500, TRY: 475, EUR: 17500, BGN: 8950, RON: 3520, RSD: 150, MKD: 285, ALL: 175, BAM: 8950, HUF: 43.5, CZK: 695, PLN: 4120, CHF: 18400, GBP: 20650, DKK: 2345, SEK: 1540, NOK: 1480, ISK: 116, UAH: 395, MDL: 910, BYN: 4950, RUB: 168, LAK: 0.75, KHR: 4.0, VND: 0.64, PHP: 278, USD: 16200 };
  var MATA_NEGARA_KHUSUS = {
    id: { mata: 'IDR', simbol: 'Rp', nama: 'Rupiah', des: 0 },
    sg: { mata: 'SGD', simbol: 'S$', nama: 'Dolar Singapura', des: 2 },
    my: { mata: 'MYR', simbol: 'RM', nama: 'Ringgit Malaysia', des: 2 },
    bn: { mata: 'BND', simbol: 'B$', nama: 'Dolar Brunei', des: 2 },
    tl: { mata: 'USD', simbol: '$', nama: 'Dolar AS', des: 2 },
    th: { mata: 'THB', simbol: '฿', nama: 'Baht Thailand', des: 0 },
    mm: { mata: 'MMK', simbol: 'K', nama: 'Kyat Myanmar', des: 0 },
    la: { mata: 'LAK', simbol: '₭', nama: 'Kip Laos', des: 0 },
    kh: { mata: 'KHR', simbol: '៛', nama: 'Riel Kamboja', des: 0 },
    vn: { mata: 'VND', simbol: '₫', nama: 'Dong Vietnam', des: 0 },
    ph: { mata: 'PHP', simbol: '₱', nama: 'Peso Filipina', des: 0 },
    bd: { mata: 'BDT', simbol: '৳', nama: 'Taka Bangladesh', des: 0 },
    'in': { mata: 'INR', simbol: '₹', nama: 'Rupee India', des: 0 },
    pk: { mata: 'PKR', simbol: '₨', nama: 'Rupee Pakistan', des: 0 },
    ir: { mata: 'IRR', simbol: '﷼', nama: 'Rial Iran', des: 0 },
    iq: { mata: 'IQD', simbol: 'ع.د', nama: 'Dinar Irak', des: 0 },
    kw: { mata: 'KWD', simbol: 'د.ك', nama: 'Dinar Kuwait', des: 2 },
    jo: { mata: 'JOD', simbol: 'د.أ', nama: 'Dinar Yordania', des: 2 },
    sa: { mata: 'SAR', simbol: '﷼', nama: 'Riyal Arab Saudi', des: 2 },
    ae: { mata: 'AED', simbol: 'د.إ', nama: 'Dirham UEA', des: 2 },
    qa: { mata: 'QAR', simbol: 'ر.ق', nama: 'Riyal Qatar', des: 2 },
    bh: { mata: 'BHD', simbol: 'د.ب', nama: 'Dinar Bahrain', des: 2 },
    om: { mata: 'OMR', simbol: 'ر.ع.', nama: 'Rial Oman', des: 2 },
    ye: { mata: 'YER', simbol: '﷼', nama: 'Rial Yaman', des: 0 },
    cn: { mata: 'CNY', simbol: '¥', nama: 'Yuan Tiongkok', des: 2 },
    hk: { mata: 'HKD', simbol: 'HK$', nama: 'Dolar Hong Kong', des: 2 },
    mo: { mata: 'MOP', simbol: 'MOP$', nama: 'Pataca Makau', des: 2 },
    tw: { mata: 'TWD', simbol: 'NT$', nama: 'Dolar Taiwan', des: 0 },
    kr: { mata: 'KRW', simbol: '₩', nama: 'Won Korea', des: 0 },
    jp: { mata: 'JPY', simbol: '¥', nama: 'Yen Jepang', des: 0 },
    kz: { mata: 'KZT', simbol: '₸', nama: 'Tenge Kazakhstan', des: 0 },
    kg: { mata: 'KGS', simbol: 'с', nama: 'Som Kirgizstan', des: 0 },
    uz: { mata: 'UZS', simbol: 'soʻm', nama: 'Som Uzbekistan', des: 0 },
    tm: { mata: 'TMT', simbol: 'm', nama: 'Manat Turkmenistan', des: 2 },
    tj: { mata: 'TJS', simbol: 'ЅМ', nama: 'Somoni Tajikistan', des: 2 },
    af: { mata: 'AFN', simbol: '؋', nama: 'Afghani', des: 0 },
    np: { mata: 'NPR', simbol: 'रू', nama: 'Rupee Nepal', des: 0 },
    bt: { mata: 'BTN', simbol: 'Nu.', nama: 'Ngultrum Bhutan', des: 0 },
    lk: { mata: 'LKR', simbol: 'Rs', nama: 'Rupee Sri Lanka', des: 0 },
    mv: { mata: 'MVR', simbol: 'Rf', nama: 'Rufiyaa Maladewa', des: 2 },
    sy: { mata: 'SYP', simbol: '£S', nama: 'Pound Suriah', des: 0 },
    lb: { mata: 'LBP', simbol: 'ل.ل', nama: 'Pound Lebanon', des: 0 },
    ps: { mata: 'ILS', simbol: '₪', nama: 'Shekel (Palestina)', des: 2 },
    az: { mata: 'AZN', simbol: '₼', nama: 'Manat Azerbaijan', des: 2 },
    ge: { mata: 'GEL', simbol: '₾', nama: 'Lari Georgia', des: 2 },
    am: { mata: 'AMD', simbol: '֏', nama: 'Dram Armenia', des: 0 },
    mn: { mata: 'MNT', simbol: '₮', nama: 'Tugrik Mongolia', des: 0 },
    kp: { mata: 'KPW', simbol: '₩', nama: 'Won Korea Utara', des: 0 },
    cx: { mata: 'AUD', simbol: 'A$', nama: 'Dolar Australia (Christmas)', des: 2 },
    cc: { mata: 'AUD', simbol: 'A$', nama: 'Dolar Australia (Cocos)', des: 2 },
    tr: { mata: 'TRY', simbol: '₺', nama: 'Lira Turki', des: 2 },
    cy: { mata: 'EUR', simbol: '€', nama: 'Euro (Siprus)', des: 2 },
    gr: { mata: 'EUR', simbol: '€', nama: 'Euro (Yunani)', des: 2 },
    bg: { mata: 'BGN', simbol: 'лв', nama: 'Lev Bulgaria', des: 2 },
    ro: { mata: 'RON', simbol: 'lei', nama: 'Leu Rumania', des: 2 },
    rs: { mata: 'RSD', simbol: 'дин', nama: 'Dinar Serbia', des: 0 },
    mk: { mata: 'MKD', simbol: 'ден', nama: 'Denar Makedonia', des: 0 },
    al: { mata: 'ALL', simbol: 'L', nama: 'Lek Albania', des: 0 },
    me: { mata: 'EUR', simbol: '€', nama: 'Euro (Montenegro)', des: 2 },
    ba: { mata: 'BAM', simbol: 'KM', nama: 'Mark Bosnia', des: 2 },
    hr: { mata: 'EUR', simbol: '€', nama: 'Euro (Kroasia)', des: 2 },
    si: { mata: 'EUR', simbol: '€', nama: 'Euro (Slovenia)', des: 2 },
    hu: { mata: 'HUF', simbol: 'Ft', nama: 'Forint Hungaria', des: 0 },
    at: { mata: 'EUR', simbol: '€', nama: 'Euro (Austria)', des: 2 },
    cz: { mata: 'CZK', simbol: 'Kč', nama: 'Koruna Ceko', des: 0 },
    sk: { mata: 'EUR', simbol: '€', nama: 'Euro (Slovakia)', des: 2 },
    pl: { mata: 'PLN', simbol: 'zł', nama: 'Złoty Polandia', des: 2 },
    de: { mata: 'EUR', simbol: '€', nama: 'Euro (Jerman)', des: 2 },
    ch: { mata: 'CHF', simbol: 'CHF', nama: 'Franc Swiss', des: 2 },
    li: { mata: 'CHF', simbol: 'CHF', nama: 'Franc Swiss (Liechtenstein)', des: 2 },
    it: { mata: 'EUR', simbol: '€', nama: 'Euro (Italia)', des: 2 },
    va: { mata: 'EUR', simbol: '€', nama: 'Euro (Vatikan)', des: 2 },
    sm: { mata: 'EUR', simbol: '€', nama: 'Euro (San Marino)', des: 2 },
    mt: { mata: 'EUR', simbol: '€', nama: 'Euro (Malta)', des: 2 },
    nl: { mata: 'EUR', simbol: '€', nama: 'Euro (Belanda)', des: 2 },
    be: { mata: 'EUR', simbol: '€', nama: 'Euro (Belgia)', des: 2 },
    lu: { mata: 'EUR', simbol: '€', nama: 'Euro (Luksemburg)', des: 2 },
    fr: { mata: 'EUR', simbol: '€', nama: 'Euro (Prancis)', des: 2 },
    mc: { mata: 'EUR', simbol: '€', nama: 'Euro (Monako)', des: 2 },
    ad: { mata: 'EUR', simbol: '€', nama: 'Euro (Andorra)', des: 2 },
    es: { mata: 'EUR', simbol: '€', nama: 'Euro (Spanyol)', des: 2 },
    pt: { mata: 'EUR', simbol: '€', nama: 'Euro (Portugal)', des: 2 },
    gb: { mata: 'GBP', simbol: '£', nama: 'Pound Sterling', des: 2 },
    ie: { mata: 'EUR', simbol: '€', nama: 'Euro (Irlandia)', des: 2 },
    dk: { mata: 'DKK', simbol: 'kr', nama: 'Krone Denmark', des: 2 },
    se: { mata: 'SEK', simbol: 'kr', nama: 'Krona Swedia', des: 2 },
    no: { mata: 'NOK', simbol: 'kr', nama: 'Krone Norwegia', des: 2 },
    fi: { mata: 'EUR', simbol: '€', nama: 'Euro (Finlandia)', des: 2 },
    is: { mata: 'ISK', simbol: 'kr', nama: 'Króna Islandia', des: 0 },
    lt: { mata: 'EUR', simbol: '€', nama: 'Euro (Lituania)', des: 2 },
    lv: { mata: 'EUR', simbol: '€', nama: 'Euro (Latvia)', des: 2 },
    ee: { mata: 'EUR', simbol: '€', nama: 'Euro (Estonia)', des: 2 },
    ua: { mata: 'UAH', simbol: '₴', nama: 'Hryvnia Ukraina', des: 2 },
    md: { mata: 'MDL', simbol: 'L', nama: 'Leu Moldova', des: 2 },
    by: { mata: 'BYN', simbol: 'Br', nama: 'Rubel Belarus', des: 2 },
    ru: { mata: 'RUB', simbol: '₽', nama: 'Rubel Rusia', des: 2 }
  };
  function kursMata(S, mata) {
    if (!mata || mata === 'IDR') return 1;
    if (g.KK_SEJARAH && g.KK_SEJARAH.kursAsing && S) {
      var kh = g.KK_SEJARAH.kursAsing(mata, S.hari);
      if (kh != null) return kh;
    }
    if (mata === 'SGD') return (S && S.eko && S.eko.kursSgd) || KURS_DEF.SGD;
    if (g.KK_EKO && g.KK_EKO.kursLn && S) {
      var M_EKO = { MYR: 1, BND: 1, THB: 1, MMK: 1, BDT: 1, INR: 1, PKR: 1, IRR: 1, IQD: 1, KWD: 1, JOD: 1, SAR: 1, AED: 1, QAR: 1, BHD: 1, OMR: 1, YER: 1, CNY: 1, HKD: 1, MOP: 1, TWD: 1, KRW: 1, JPY: 1, KZT: 1, KGS: 1, UZS: 1, TMT: 1, TJS: 1, AFN: 1, NPR: 1, BTN: 1, LKR: 1, MVR: 1, SYP: 1, LBP: 1, ILS: 1, AZN: 1, GEL: 1, AMD: 1, MNT: 1, KPW: 1, AUD: 1, TRY: 1, EUR: 1, BGN: 1, RON: 1, RSD: 1, MKD: 1, ALL: 1, BAM: 1, HUF: 1, CZK: 1, PLN: 1, CHF: 1, GBP: 1, DKK: 1, SEK: 1, NOK: 1, ISK: 1, UAH: 1, MDL: 1, BYN: 1, RUB: 1, LAK: 1, KHR: 1, VND: 1, PHP: 1, USD: 1 };
      if (M_EKO[mata]) return g.KK_EKO.kursLn(S, mata);
    }
    return KURS_DEF[mata] || KURS_DEF.USD;
  }
  function infoMataUang(S, negOpt) {
    var neg = negOpt || negaraAktif(S) || 'id';
    if (neg === 'id') return { neg: 'id', mata: 'IDR', simbol: 'Rp', nama: 'Rupiah', namaNegara: 'Indonesia', kurs: 1, des: 0, asing: false };
    var meta = MATA_NEGARA_KHUSUS[neg] || { mata: 'USD', simbol: '$', nama: 'Dolar AS (Internasional)', des: 2 };
    var k = kursMata(S, meta.mata);
    var e = (S && S.eko) || {};
    var kunciMap = { SGD: 'tabunganSgd', MYR: 'tabunganMyr', BND: 'tabunganBnd', THB: 'tabunganThb', MMK: 'tabunganMmk', BDT: 'tabunganBdt', INR: 'tabunganInr', PKR: 'tabunganPkr', IRR: 'tabunganIrr', IQD: 'tabunganIqd', KWD: 'tabunganKwd', JOD: 'tabunganJod', SAR: 'tabunganSar', AED: 'tabunganAed', QAR: 'tabunganQar', BHD: 'tabunganBhd', OMR: 'tabunganOmr', YER: 'tabunganYer', CNY: 'tabunganCny', HKD: 'tabunganHkd', MOP: 'tabunganMop', TWD: 'tabunganTwd', KRW: 'tabunganKrw', JPY: 'tabunganJpy', KZT: 'tabunganKzt', KGS: 'tabunganKgs', UZS: 'tabunganUzs', TMT: 'tabunganTmt', TJS: 'tabunganTjs', AFN: 'tabunganAfn', NPR: 'tabunganNpr', BTN: 'tabunganBtn', LKR: 'tabunganLkr', MVR: 'tabunganMvr', SYP: 'tabunganSyp', LBP: 'tabunganLbp', ILS: 'tabunganIls', AZN: 'tabunganAzn', GEL: 'tabunganGel', AMD: 'tabunganAmd', MNT: 'tabunganMnt', KPW: 'tabunganKpw', AUD: 'tabunganAud', TRY: 'tabunganTry', EUR: 'tabunganEur', BGN: 'tabunganBgn', RON: 'tabunganRon', RSD: 'tabunganRsd', MKD: 'tabunganMkd', ALL: 'tabunganAll', BAM: 'tabunganBam', HUF: 'tabunganHuf', CZK: 'tabunganCzk', PLN: 'tabunganPln', CHF: 'tabunganChf', GBP: 'tabunganGbp', DKK: 'tabunganDkk', SEK: 'tabunganSek', NOK: 'tabunganNok', ISK: 'tabunganIsk', UAH: 'tabunganUah', MDL: 'tabunganMdl', BYN: 'tabunganByn', RUB: 'tabunganRub', LAK: 'tabunganLak', KHR: 'tabunganKhr', VND: 'tabunganVnd', PHP: 'tabunganPhp', USD: 'tabunganUsd' };
    var kunci = kunciMap[meta.mata] || 'tabunganUsd';
    return {
      neg: neg, mata: meta.mata, simbol: meta.simbol, nama: meta.nama,
      namaNegara: (NEGARA[neg] && NEGARA[neg].nama) || NAMA_NEGARA_ID[neg] || 'Luar Negeri',
      kurs: k, des: meta.des || 0, asing: true, kunci: kunci, saldo: +(e[kunci] || 0)
    };
  }
  function dariRupiah(S, rpJml, info) {
    info = info || infoMataUang(S);
    if (!info || !info.asing) return Math.round(+rpJml || 0);
    var v = (+rpJml || 0) / Math.max(0.1, info.kurs || 1);
    return info.des >= 2 ? Math.round(v * 100) / 100 : Math.max(1, Math.round(v));
  }
  function formatNominalLokal(nomLokal, info) {
    if (!info || !info.asing) return 'Rp' + Math.round(+nomLokal || 0).toLocaleString('id-ID');
    var v = +nomLokal || 0;
    var bulat = info.des >= 2 ? Math.round(v * 100) / 100 : Math.round(v);
    var str = info.des >= 2 && (Math.abs(bulat - Math.round(bulat)) > 0.001 || Math.abs(bulat) < 100)
      ? bulat.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      : Math.round(bulat).toLocaleString('id-ID');
    return info.simbol + str;
  }
  /* Zona waktu resmi per negara (UTC offset dalam jam; Indonesia memakai WIB/WITA/WIT sesuai bujur) */
  var TZ_NEGARA = {
    jp: 9, kr: 9, kp: 9, tl: 9,
    cn: 8, tw: 8, hk: 8, mo: 8, my: 8, sg: 8, bn: 8, ph: 8, mn: 8,
    th: 7, vn: 7, kh: 7, la: 7, cx: 7,
    mm: 6.5, cc: 6.5,
    bd: 6, bt: 6, kg: 6,
    np: 5.75,
    'in': 5.5, lk: 5.5,
    pk: 5, uz: 5, tj: 5, tm: 5, mv: 5, kz: 5,
    af: 4.5,
    ae: 4, om: 4, az: 4, ge: 4, am: 4,
    ir: 3.5,
    sa: 3, qa: 3, bh: 3, kw: 3, ye: 3, iq: 3, jo: 3, sy: 3, tr: 3, ru: 3, by: 3,
    lb: 2, ps: 2, cy: 2, gr: 2, bg: 2, ro: 2, fi: 2, ee: 2, lv: 2, lt: 2, ua: 2, md: 2,
    de: 1, fr: 1, it: 1, es: 1, nl: 1, be: 1, ch: 1, at: 1, pl: 1, cz: 1, sk: 1, hu: 1, hr: 1, si: 1, rs: 1, ba: 1, me: 1, al: 1, mk: 1, dk: 1, no: 1, se: 1, li: 1, lu: 1, mc: 1, sm: 1, va: 1, mt: 1, ad: 1,
    gb: 0, ie: 0, pt: 0, is: 0
  };
  var TZ_SINGKAT = {
    jp: 'JST', kr: 'KST', kp: 'KST', cn: 'CST', tw: 'CST', hk: 'HKT', mo: 'CST', sg: 'SGT', my: 'MYT', bn: 'BNT', ph: 'PHT',
    th: 'ICT', vn: 'ICT', kh: 'ICT', la: 'ICT', mm: 'MMT', bd: 'BST', 'in': 'IST', pk: 'PKT', ir: 'IRST',
    sa: 'AST', qa: 'AST', bh: 'AST', kw: 'AST', iq: 'AST', ye: 'AST', ae: 'GST', om: 'GST', tr: 'TRT',
    gb: 'GMT', de: 'CET', fr: 'CET', it: 'CET', es: 'CET', nl: 'CET', ch: 'CET', ru: 'MSK'
  };
  function zonaWaktu(S, lonOpt, negOpt) {
    var neg = negOpt || negaraAktif(S) || 'id';
    if (neg === 'id') {
      var lon = lonOpt;
      if (lon == null && g.KK_OJEK && g.KK_OJEK.lokasiSekarang && S) { var lk = g.KK_OJEK.lokasiSekarang(S); if (lk) lon = lk.lon; }
      if (lon == null) return 7;
      return lon >= 131 ? 9 : lon >= 115.5 ? 8 : 7;
    }
    return TZ_NEGARA[neg] != null ? TZ_NEGARA[neg] : 7;
  }
  function labelZonaWaktu(S, lonOpt, negOpt) {
    var neg = negOpt || negaraAktif(S) || 'id';
    var tz = zonaWaktu(S, lonOpt, neg);
    if (neg === 'id') return tz === 9 ? 'WIT' : tz === 8 ? 'WITA' : 'WIB';
    var sg = TZ_SINGKAT[neg];
    if (sg) return sg;
    var jamInt = Math.trunc(tz);
    var mnt = Math.round(Math.abs(tz - jamInt) * 60);
    return 'UTC' + (tz >= 0 ? '+' : '') + jamInt + (mnt ? ':' + String(mnt).padStart(2, '0') : '');
  }
  /* Indeks biaya hidup / harga barang & jasa lokal relatif terhadap Indonesia (1.0) */
  var INDEKS_HARGA = {
    id: 1.0, vn: 0.85, kh: 0.90, la: 0.85, mm: 0.75, bd: 0.75, 'in': 0.80, pk: 0.72, np: 0.78, lk: 0.85, af: 0.70, ye: 0.85, sy: 0.75,
    ph: 1.05, th: 1.15, my: 1.25, tl: 1.10, uz: 0.85, kg: 0.80, tj: 0.78, tm: 0.95, kz: 1.15, mn: 1.05,
    cn: 1.65, tw: 1.85, tr: 1.45, ir: 0.95, iq: 1.25, jo: 1.85, lb: 1.55, az: 1.15, ge: 1.20, am: 1.15, ru: 1.35, ua: 0.95, md: 0.95, by: 1.05,
    sa: 2.25, om: 2.35, bh: 2.45, kw: 2.85, ae: 3.35, qa: 3.45,
    kr: 3.10, jp: 3.25, hk: 4.10, mo: 3.80, sg: 4.35, cx: 4.20, cc: 4.20,
    pl: 2.15, hu: 2.05, cz: 2.35, ro: 1.95, bg: 1.80, rs: 1.75, ba: 1.65, al: 1.60, mk: 1.55, gr: 2.65, cy: 2.85, pt: 2.65, es: 2.95,
    it: 3.35, de: 3.65, fr: 3.85, nl: 3.95, be: 3.80, at: 3.75, fi: 3.95, se: 4.05, dk: 4.55, ie: 4.25, gb: 4.45,
    lu: 4.75, li: 5.50, ch: 6.10, no: 5.10, is: 5.40
  };
  function indeksHargaNegara(S, negOpt) {
    var neg = negOpt || negaraAktif(S) || 'id';
    return INDEKS_HARGA[neg] != null ? INDEKS_HARGA[neg] : 2.0;
  }
  function formatDariRp(S, rpJml, opsi) {
    opsi = opsi || {};
    if (opsi.rp) return 'Rp' + Math.round(+rpJml || 0).toLocaleString('id-ID');
    var info = infoMataUang(S, opsi.neg);
    if (!info || !info.asing) return 'Rp' + Math.round(+rpJml || 0).toLocaleString('id-ID');
    var nomRp = (+rpJml || 0) * (opsi.pakaiIndeks ? indeksHargaNegara(S, info.neg) : 1);
    return formatNominalLokal(dariRupiah(S, nomRp, info), info);
  }
  function rumahDiLN(S) { var w = S.rumah && S.rumah.wilayah; return !!(w && w.kabId && /^(my|bn|tl|th|mm|la|kh|vn|ph|bd|in|pk|ir|iq|kw|jo|sa|ae|qa|bh|om|ye|cn|hk|mo|tw|kr|jp|kz|kg|uz|tm|tj|af|np|bt|lk|mv|sy|lb|ps|az|ge|am|mn|kp|cx|cc|tr|cy|gr|bg|ro|rs|mk|al|me|ba|hr|si|hu|at|cz|sk|pl|de|ch|li|it|va|sm|mt|nl|be|lu|fr|mc|ad|es|pt|gb|ie|dk|se|no|fi|is|lt|lv|ee|ua|md|by|ru)_/.test(String(w.kabId))); }
  function pindahKe(S, kab, kec) {
    if (g.KK_WILAYAH && S.ojek) { S.ojek.lokasi = g.KK_WILAYAH.titikAwal(kab, kec); if (S.diri) S.diri.posisi = 'kedai'; }
  }
  function posUntukKab(S) { /* pos yang bisa dipakai dari lokasi sekarang */
    var l = lokSekarang(S), kab = l && l.kabId, neg = diLN(S) ? S.ln.neg : 'id', hasil = [];
    POS.forEach(function (p) {
      if (neg === 'id' && p.indo && p.indo[0] === kab) hasil.push({ pos: p, arah: 'masuk', ke: p.neg, dariSisi: p.indo, keSisi: p.luar });
      else if (neg !== 'id') {
        if (p.indo && p.neg === neg) hasil.push({ pos: p, arah: 'pulang', ke: 'id', dariSisi: p.luar, keSisi: p.indo });
        if (p.luar2 && p.neg === neg) hasil.push({ pos: p, arah: 'lintas', ke: p.neg2, dariSisi: p.luar, keSisi: p.luar2 });
        if (p.luar2 && p.neg2 === neg) hasil.push({ pos: p, arah: 'lintas', ke: p.neg, dariSisi: p.luar2, keSisi: p.luar });
      }
    });
    return hasil;
  }
  /* daftar untuk tampilan: semua pos relevan + alasan bila belum bisa dilewati */
  function daftarPos(S) {
    var l = siapkan(S), neg = diLN(S) ? S.ln.neg : 'id', lok = lokSekarang(S), kab = lok && lok.kabId, out = [];
    POS.forEach(function (p) {
      if (neg === 'id') { if (p.indo) out.push({ pos: p, arah: 'masuk', ke: p.neg, bisa: !!(p.indo && p.indo[0] === kab), alasan: (p.indo[0] !== kab) ? 'Harus berada di ' + (g.KK_WILAYAH.kab(p.indo[0]) || {}).nama : '' }); }
      else if (p.neg === neg || p.neg2 === neg) {
        var sisi = (p.neg === neg) ? p.luar : p.luar2;
        var ok = sisi[0] === kab, al = ok ? '' : 'Harus berada di ' + ((g.KK_WILAYAH.kab(sisi[0]) || {}).nama || sisi[0]);
        if (p.indo && p.neg === neg) out.push({ pos: p, arah: 'pulang', ke: 'id', bisa: ok, alasan: al });
        if (p.luar2) out.push({ pos: p, arah: 'lintas', ke: p.neg === neg ? p.neg2 : p.neg, bisa: ok, alasan: al });
      }
    });
    return out;
  }
  function aturanMasukNegara(S, ke) {
    var ln = siapkan(S), N = NEGARA[ke];
    if (!punyaPaspor(S)) return 'Wajib punya E-Paspor RI dulu (menu Imigrasi). Tanpa paspor tidak bisa melewati imigrasi ' + N.nama + '.';
    if ((S.hari || 0) < ln.ban[ke]) return '🚫 Kamu dilarang masuk ' + N.nama + ' sampai hari ke-' + ln.ban[ke] + ' (' + (ln.ban[ke] - S.hari) + ' hari lagi) karena overstay.';
    return null;
  }
  function bayarBus(S, km) { /* bus lokal dalam mata uang negara yang sedang dikunjungi */
    var neg = S.ln && NEGARA[S.ln.neg]; if (!neg) return 'Bus lokal hanya di luar negeri.';
    var tarif = Math.round(Math.max(neg.tarifMin, km * neg.tarifKm) * 100) / 100;
    var by = g.KK_EKO.bayarLn(S, neg.mata, tarif, 'Bus ' + km.toFixed(1) + ' km');
    return by === true ? tarif : by;
  }
  function lintas(S, idPos, arah) {
    var ln = siapkan(S), opsi = daftarPos(S).filter(function (o) { return o.pos.id === idPos && o.arah === arah; })[0];
    if (!opsi) return 'Pos lintas batas tidak tersedia dari lokasimu sekarang.';
    if (!opsi.bisa) return opsi.alasan || 'Belum bisa melewati pos ini.';
    var p = opsi.pos, ke = opsi.ke;
    if (ke !== 'id') { var tolak = aturanMasukNegara(S, ke); if (tolak) return tolak; }
    if (p.biayaRp > 0 && opsi.arah !== 'lintas') {
      var byF = g.KK_UANG.bayarPilihan(S, p.biayaRp, 'Tiket kapal ' + p.nama, S._metodeBayar || 'bank');
      if (byF !== true) return byF;
    }
    if (arah === 'masuk') {
      if (S.sg && S.sg.diSG) return 'Kamu masih di Singapura.';
      var N = NEGARA[ke], ketVoa = '';
      if (N.voaUsd > 0) {
        var eUsd = g.KK_EKO && g.KK_EKO.siapkan ? g.KK_EKO.siapkan(S) : null;
        if (eUsd && (eUsd.tabunganUsd || 0) >= N.voaUsd) {
          eUsd.tabunganUsd = Math.round((eUsd.tabunganUsd - N.voaUsd) * 100) / 100;
          ketVoa = ' Biaya Visa on Arrival $' + N.voaUsd + ' USD dipotong dari Dompet USD.';
        } else {
          var kursV = (g.KK_EKO && g.KK_EKO.kursLn) ? g.KK_EKO.kursLn(S, 'USD') : 14500;
          var rpVoa = Math.round(N.voaUsd * kursV);
          var byV = g.KK_UANG.bayarPilihan(S, rpVoa, 'Visa on Arrival ' + N.nama + ' ($' + N.voaUsd + ')', S._metodeBayar || 'bank');
          if (byV !== true) return 'Butuh $' + N.voaUsd + ' USD (atau Rp' + rpVoa.toLocaleString('id-ID') + ') untuk Visa on Arrival ' + N.nama + '.';
          ketVoa = ' Visa on Arrival $' + N.voaUsd + ' (Rp' + rpVoa.toLocaleString('id-ID') + ') terbayar.';
        }
      }
      pindahKe(S, p.luar[0], p.luar[1]);
      ln.neg = ke; ln.masuk = S.hari; ln.batas = S.hari + N.hari;
      setAksesLn(ke);
      return { ok: true, menit: 90, teks: N.bendera + ' Lolos imigrasi ' + p.nama + '!' + ketVoa + ' Izin tinggal ' + N.hari + ' hari (sampai hari ke-' + ln.batas + '). Transaksi di ' + N.nama + ' memakai ' + N.mata + ' (' + N.simbol + ').' };
    }
    if (arah === 'pulang') {
      if (rumahDiLN(S)) return 'Rumah/basecamp kamu masih di luar negeri. Pindahkan domisili ke Indonesia dulu.';
      pindahKe(S, p.indo[0], p.indo[1]);
      ln.neg = 'id'; ln.batas = -1; setAksesLn('id');
      if (S.ojek) S.ojek.lokasi = g.KK_WILAYAH.titikAwal(p.indo[0], p.indo[1]);
      return { ok: true, menit: 90, teks: '🇮🇩 Kembali ke Indonesia lewat ' + p.nama + '. Pemilih wilayah luar negeri ditutup lagi.' };
    }
    var Nb = NEGARA[ke];
    pindahKe(S, (ke === p.neg ? p.luar : p.luar2)[0], (ke === p.neg ? p.luar : p.luar2)[1]);
    ln.neg = ke; ln.masuk = S.hari; ln.batas = S.hari + Nb.hari;
    setAksesLn(ke);
    return { ok: true, menit: 60, teks: Nb.bendera + ' Masuk ' + Nb.nama + ' lewat ' + p.nama + '. Bebas visa ' + Nb.hari + ' hari (sampai hari ke-' + ln.batas + ').' };
  }
  function deportasi(S, sebab, hariIni) {
    var ln = S.ln, neg = ln.neg, N = NEGARA[neg];
    ln.ban[neg] = (hariIni != null ? hariIni : (S.hari || 0)) + BAN_HARI;
    ln.neg = 'id'; ln.batas = -1; setAksesLn('id');
    if (S.rumah) delete S.rumah.wilayah;
    if (S.ojek) { S.ojek.lokasi = null; S.ojek.online = false; }
    return '🚨 DIDEPORTASI dari ' + N.nama + ' (' + sebab + '). Dilarang masuk ' + BAN_HARI + ' hari. Kamu dipulangkan ke kota asal di Indonesia.';
  }
  function gantiHari(S, nLama, nBaru) {
    var ln = siapkan(S), kabar = [];
    if (!diLN(S)) return kabar;
    var N = NEGARA[ln.neg], sisa = ln.batas - nBaru;
    if (nBaru > ln.batas) { kabar.push(deportasi(S, 'overstay bebas visa ' + N.hari + ' hari', nBaru)); return kabar; }
    if (sisa <= 3 && sisa >= 0) kabar.push('⚠️ Imigrasi ' + N.nama + ': izin tinggal bebas visamu habis ' + (sisa === 0 ? 'HARI INI' : sisa + ' hari lagi') + '. Pulang lewat pos lintas batas!');
    return kabar;
  }
  function larangOjol(S) {
    if (!diLN(S)) return null;
    return 'Pemegang paspor RI dengan bebas visa tidak boleh bekerja di ' + NEGARA[S.ln.neg].nama + ' (ojol/taksi daring butuh izin kerja & lisensi setempat).';
  }
  function rumahJauh(S) {
    if (!diLN(S)) return null;
    if (rumahDiLN(S)) return null;
    return '🏠 Rumahmu ada di Indonesia. Untuk pulang pakai Layanan Warga → Imigrasi → pos lintas batas (atau pindahkan domisili lewat Info Lokasi).';
  }

  function sinkronNegaraLokasi(S, kabId) {
    if (!S || !kabId) return 'id';
    var negBaru = negaraKab(kabId) || 'id';
    var ln = siapkan(S);
    if (negBaru === 'sg') {
      ln.neg = 'id'; ln.batas = -1; setAksesLn('id');
      S.sg = S.sg || {}; S.sg.diSG = true; S.sg.masuk = S.hari || 1; S.sg.batas = (S.hari || 1) + 30;
      g.KK_SG_AKSES = true;
    } else if (negBaru !== 'id') {
      if (S.sg) S.sg.diSG = false;
      g.KK_SG_AKSES = false;
      var N = NEGARA[negBaru];
      ln.neg = negBaru; ln.masuk = S.hari || 1; ln.batas = (S.hari || 1) + ((N && N.hari) || 30);
      setAksesLn(negBaru);
    } else {
      if (S.sg) S.sg.diSG = false;
      g.KK_SG_AKSES = false;
      ln.neg = 'id'; ln.batas = -1; setAksesLn('id');
    }
    return negBaru;
  }

  g.KK_LN = {
    NEGARA: NEGARA, NAMA_NEGARA_ID: NAMA_NEGARA_ID, POS: POS, BAN_HARI: BAN_HARI, siapkan: siapkan, setAksesLn: setAksesLn, sinkronNegaraLokasi: sinkronNegaraLokasi,
    negaraKab: negaraKab, negaraAktif: negaraAktif, diLN: diLN, mataAktif: mataAktif, punyaPaspor: punyaPaspor,
    infoMataUang: infoMataUang, kursMata: kursMata, dariRupiah: dariRupiah, formatNominalLokal: formatNominalLokal, formatDariRp: formatDariRp,
    zonaWaktu: zonaWaktu, labelZonaWaktu: labelZonaWaktu, indeksHargaNegara: indeksHargaNegara,
    daftarPos: daftarPos, posUntukKab: posUntukKab, lintas: lintas, bayarBus: bayarBus, gantiHari: gantiHari, deportasi: deportasi,
    larangOjol: larangOjol, rumahJauh: rumahJauh
  };
})(typeof window !== 'undefined' ? window : globalThis);
