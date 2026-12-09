/* tempat_makan.js — P421: makan & minum harus singgah ke tempatnya (warkop, coffee shop, nasi goreng, bakso & mie ayam,
   RM Padang, warteg, soto, sate, ayam geprek, kuliner khas, minimarket). Satu-satunya beli dari rumah: GoFood.
   Harga dasar = harga 2020 kota acuan (makan Rp15.000), ikut faktor kota & tahun (KK_HARGA).
   Rokok dibeli di warung/minimarket: ecer, bungkus, slop (10 bks), bal (10 slop), dus — harga per tahun ikut kenaikan cukai. */
(function (g) {
  'use strict';
  var N = g.KK_NYATA || {};

  /* jam: [buka, tutup] jam bulat; tutup < buka berarti lewat tengah malam; null = 24 jam */
  var JENIS = [
    { id: 'warkop', nama: 'Warkop', ikon: '☕', jam: null, km: [0.3, 1.4], colokan: true, rokok: 'warung', ket: 'Kopi, gorengan & Indomie',
      menu: [
        { id: 'kopi', nama: 'Kopi hitam', h: 4000, ky: 0, mn: 20, st: 12, minum: true },
        { id: 'kopisusu', nama: 'Kopi susu', h: 6000, ky: 3, mn: 22, st: 14, minum: true },
        { id: 'tehpanas', nama: 'Teh manis panas', h: 3000, ky: 2, mn: 25, st: 4, minum: true },
        { id: 'esteh', nama: 'Es teh manis', h: 4000, ky: 3, mn: 100, st: 3, minum: true },
        { id: 'gorengan', nama: 'Gorengan 5 biji', h: 5000, ky: 18, mn: 0, st: 0, lemak: true },
        { id: 'mierebus', nama: 'Indomie rebus + telur', h: 10000, ky: 45, mn: 15, st: 2, lemak: true },
        { id: 'miegoreng', nama: 'Indomie goreng + telur', h: 10000, ky: 48, mn: 0, st: 2, lemak: true },
        { id: 'rotibakar', nama: 'Roti bakar coklat keju', h: 12000, ky: 30, mn: 0, st: 0 },
        { id: 'air', nama: 'Air mineral 600 ml', h: 4000, ky: 0, mn: 100, st: 0, minum: true }
      ] },
    { id: 'coffeeshop', nama: 'Coffee Shop', ikon: '🧋', jam: [10, 22], km: [0.6, 2.8], colokan: true, ket: 'AC, WiFi & kopi kekinian',
      menu: [
        { id: 'esaren', nama: 'Es kopi susu gula aren', h: 18000, ky: 5, mn: 30, st: 25, minum: true },
        { id: 'americano', nama: 'Americano', h: 22000, ky: 0, mn: 25, st: 28, minum: true },
        { id: 'latte', nama: 'Caffe latte', h: 28000, ky: 5, mn: 28, st: 22, minum: true },
        { id: 'matcha', nama: 'Matcha latte', h: 30000, ky: 8, mn: 30, st: 8, minum: true },
        { id: 'croissant', nama: 'Croissant butter', h: 25000, ky: 25, mn: 0, st: 0 },
        { id: 'air', nama: 'Air mineral', h: 8000, ky: 0, mn: 100, st: 0, minum: true }
      ] },
    { id: 'nasgor', nama: 'Nasi Goreng', ikon: '🍳', jam: [17, 1], km: [0.4, 2.2], ket: 'Nasi goreng, mie & mie tiau (sore–malam)',
      menu: [
        { id: 'nasgor', nama: 'Nasi goreng', h: 15000, ky: 78, mn: 5, st: 3, lemak: true },
        { id: 'nasgorspesial', nama: 'Nasi goreng spesial telur', h: 20000, ky: 85, mn: 5, st: 3, lemak: true },
        { id: 'miegoreng', nama: 'Mie goreng', h: 15000, ky: 72, mn: 5, st: 3, lemak: true },
        { id: 'mierebus', nama: 'Mie rebus', h: 15000, ky: 65, mn: 18, st: 3, lemak: true },
        { id: 'mietiau', nama: 'Mie tiau goreng', h: 17000, ky: 75, mn: 5, st: 3, lemak: true },
        { id: 'kwetiaurebus', nama: 'Kwetiau rebus', h: 17000, ky: 68, mn: 18, st: 3, lemak: true },
        { id: 'capcay', nama: 'Capcay kuah', h: 18000, ky: 55, mn: 15, st: 2, sehat: true },
        { id: 'esteh', nama: 'Es teh manis', h: 4000, ky: 3, mn: 100, st: 3, minum: true }
      ] },
    { id: 'bakso', nama: 'Bakso & Mie Ayam', ikon: '🍜', jam: [10, 21], km: [0.4, 2.4], ket: 'Bakso urat & mie ayam',
      menu: [
        { id: 'bakso', nama: 'Bakso biasa', h: 12000, ky: 55, mn: 20, st: 2, lemak: true },
        { id: 'baksourat', nama: 'Bakso urat', h: 15000, ky: 62, mn: 20, st: 2, lemak: true },
        { id: 'mieayam', nama: 'Mie ayam', h: 12000, ky: 58, mn: 8, st: 2, lemak: true },
        { id: 'mieayambakso', nama: 'Mie ayam bakso', h: 17000, ky: 72, mn: 12, st: 2, lemak: true },
        { id: 'esjeruk', nama: 'Es jeruk', h: 5000, ky: 3, mn: 38, st: 3, minum: true },
        { id: 'esteh', nama: 'Es teh manis', h: 4000, ky: 3, mn: 100, st: 3, minum: true }
      ] },
    { id: 'padang', nama: 'Rumah Makan Padang', ikon: '🍛', jam: [7, 22], km: [0.8, 3.2], sahur: true, ket: 'Enak, porsi kenyang, harga paling mahal',
      menu: [
        { id: 'rendang', nama: 'Nasi rendang', h: 28000, ky: 88, mn: 5, st: 4, lemak: true },
        { id: 'ayampop', nama: 'Nasi ayam pop', h: 25000, ky: 82, mn: 5, st: 4 },
        { id: 'dendeng', nama: 'Nasi dendeng balado', h: 30000, ky: 86, mn: 5, st: 4, lemak: true },
        { id: 'kikil', nama: 'Nasi gulai kikil', h: 22000, ky: 78, mn: 8, st: 3, lemak: true },
        { id: 'ayambakar', nama: 'Nasi ayam bakar', h: 25000, ky: 82, mn: 5, st: 4 },
        { id: 'tehtelur', nama: 'Teh telur', h: 12000, ky: 10, mn: 20, st: 12, minum: true },
        { id: 'esteh', nama: 'Es teh manis', h: 6000, ky: 3, mn: 100, st: 3, minum: true }
      ] },
    { id: 'warteg', nama: 'Warteg', ikon: '🍚', jam: null, km: [0.3, 1.8], rokok: 'warung', sahur: true, ket: 'Paling hemat, buka 24 jam',
      menu: [
        { id: 'nasisayur', nama: 'Nasi sayur + tempe orek', h: 10000, ky: 60, mn: 10, st: 2, sehat: true },
        { id: 'nasitelur', nama: 'Nasi telur balado + sayur', h: 12000, ky: 66, mn: 8, st: 2 },
        { id: 'nasitongkol', nama: 'Nasi ikan tongkol + sayur', h: 14000, ky: 70, mn: 8, st: 3, sehat: true },
        { id: 'nasiayam', nama: 'Nasi ayam goreng + sayur', h: 16000, ky: 75, mn: 8, st: 3, lemak: true },
        { id: 'tehpanas', nama: 'Teh manis panas', h: 3000, ky: 2, mn: 25, st: 4, minum: true },
        { id: 'esteh', nama: 'Es teh manis', h: 4000, ky: 3, mn: 100, st: 3, minum: true }
      ] },
    { id: 'soto', nama: 'Warung Soto', ikon: '🥣', jam: [6, 15], km: [0.5, 2.4], ket: 'Sarapan hangat (pagi–siang)',
      menu: [
        { id: 'sotoayam', nama: 'Soto ayam + nasi', h: 15000, ky: 72, mn: 22, st: 3, sehat: true },
        { id: 'sotodaging', nama: 'Soto daging + nasi', h: 22000, ky: 76, mn: 22, st: 3 },
        { id: 'sotobetawi', nama: 'Soto betawi + nasi', h: 25000, ky: 80, mn: 20, st: 3, lemak: true },
        { id: 'kerupuk', nama: 'Kerupuk', h: 2000, ky: 5, mn: 0, st: 0 },
        { id: 'esteh', nama: 'Es teh manis', h: 4000, ky: 3, mn: 100, st: 3, minum: true }
      ] },
    { id: 'sate', nama: 'Warung Sate', ikon: '🍢', jam: [16, 23], km: [0.6, 2.8], ket: 'Sate ayam & kambing (sore–malam)',
      menu: [
        { id: 'sateayam', nama: 'Sate ayam 10 tusuk + lontong', h: 22000, ky: 76, mn: 5, st: 3, lemak: true },
        { id: 'satepadang', nama: 'Sate padang + ketupat', h: 20000, ky: 72, mn: 8, st: 3, lemak: true },
        { id: 'satekambing', nama: 'Sate kambing 10 tusuk + nasi', h: 35000, ky: 80, mn: 5, st: 4, lemak: true },
        { id: 'esteh', nama: 'Es teh manis', h: 4000, ky: 3, mn: 100, st: 3, minum: true }
      ] },
    { id: 'geprek', nama: 'Ayam Geprek', ikon: '🍗', jam: [10, 22], km: [0.5, 2.6], ket: 'Ayam geprek sambal pedas',
      menu: [
        { id: 'geprek', nama: 'Ayam geprek + nasi', h: 15000, ky: 75, mn: 5, st: 3, lemak: true },
        { id: 'geprekkeju', nama: 'Geprek keju + nasi', h: 20000, ky: 78, mn: 5, st: 3, lemak: true },
        { id: 'geprekmozza', nama: 'Geprek mozzarella + nasi', h: 25000, ky: 80, mn: 5, st: 3, lemak: true },
        { id: 'esjeruk', nama: 'Es jeruk', h: 5000, ky: 3, mn: 38, st: 3, minum: true },
        { id: 'esteh', nama: 'Es teh manis', h: 4000, ky: 3, mn: 100, st: 3, minum: true }
      ] },
    { id: 'khas', nama: 'Kuliner Khas', ikon: '🍲', jam: [9, 21], km: [1.0, 3.8], ket: 'Masakan khas daerah setempat', menu: null },
    { id: 'minimarket', nama: 'Minimarket', ikon: '🏪', jam: null, km: [0.2, 1.2], colokan: true, rokok: 'minimarket', ket: 'Minuman dingin, roti & rokok (24 jam)',
      menu: [
        { id: 'air', nama: 'Air mineral 600 ml', h: 3500, ky: 0, mn: 100, st: 0, minum: true },
        { id: 'tehbotol', nama: 'Teh botol dingin', h: 5000, ky: 4, mn: 100, st: 4, minum: true },
        { id: 'kopibotol', nama: 'Kopi susu botol dingin', h: 8000, ky: 5, mn: 28, st: 22, minum: true },
        { id: 'energi', nama: 'Minuman berenergi', h: 7000, ky: 0, mn: 25, st: 30, minum: true },
        { id: 'susukotak', nama: 'Susu kotak 250 ml', h: 6000, ky: 8, mn: 20, st: 3, minum: true, sehat: true },
        { id: 'roti', nama: 'Roti isi', h: 8000, ky: 25, mn: 0, st: 0 }
      ] }
  ];
  var TAKJIL = [
    { id: 'kolak', nama: 'Kolak pisang (takjil)', h: 8000, ky: 22, mn: 15, st: 6 },
    { id: 'esbuah', nama: 'Es buah (takjil)', h: 10000, ky: 10, mn: 35, st: 6, minum: true }
  ];
  var SAHUR = { id: 'paketsahur', nama: 'Paket sahur (nasi, lauk, teh)', h: 15000, ky: 80, mn: 20, st: 4 };

  /* ---------- rokok: harga 2020 (warung, per bungkus) + kenaikan cukai per tahun ---------- */
  var ROKOK_2020 = { sampoerna_mild16: 23500, surya16: 25000, surya12: 18000, djarum_super16: 24000, djarum_mld: 18500, marlboro_merah: 26500, marlboro_ice: 27000, la_bold: 25000, esse_change: 27500, camel_yellow: 22000, juara_kretek: 12000 };
  var CUKAI = { 2020: 1, 2021: 1.12, 2022: 1.232, 2023: 1.355, 2024: 1.49, 2025: 1.565, 2026: 1.61 };
  var KEMASAN = [
    { id: 'ecer', nama: 'Ecer', bks: 0, diskon: 1 },
    { id: 'bks', nama: 'Bungkus', bks: 1, diskon: 1 },
    { id: 'slop', nama: 'Slop', bks: 10, diskon: 0.95, ket: '10 bks' },
    { id: 'bal', nama: 'Bal', bks: 100, diskon: 0.92, ket: '10 slop' },
    { id: 'dus', nama: 'Dus', bks: 600, diskon: 0.89, ket: '6 bal' }
  ];
  /* P422: isi bal & dus mengikuti isi batang (sesuai distribusi Gudang Garam):
     isi 12 → 1 bal = 20 slop (200 bks), 1 dus = 4 bal (800 bks); isi 16 → 1 bal = 10 slop, 1 dus = 6 bal (600 bks);
     isi 20 (rokok putih) → 1 bal = 10 slop, 1 dus = 5 bal (500 bks) */
  function isiKemasan(isi) {
    if (isi <= 12) return { balSlop: 20, dusBal: 4 };
    if (isi >= 20) return { balSlop: 10, dusBal: 5 };
    return { balSlop: 10, dusBal: 6 };
  }

  function tahun(S) { return (g.KK_KAL && g.KK_KAL.tgl) ? g.KK_KAL.tgl(S.hari).y : 2020; }
  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function kotaRef(S) {
    var id = (S && S.travel && S.travel.aktif && S.travel.di) ? S.travel.di : (S && S.ojek && S.ojek.lokasi && S.ojek.lokasi.kabId) || (S && S.kota);
    return (N.kota || []).filter(function (k) { return k.id === id; })[0] || null;
  }
  function rpS(S, n) { return (g.KK_LN && g.KK_LN.formatDariRp) ? g.KK_LN.formatDariRp(S, n) : rp(n); }
  function harga(S, base) {
    var k = kotaRef(S), f = (k && k.makan) ? 1 + (k.makan / 15000 - 1) * 0.6 : 1;
    return Math.max(500, Math.round(base * f * inflasi(S) / 500) * 500);
  }
  function inflasi(S) { return Math.pow(1.045, Math.max(0, tahun(S) - 2020)); } /* harga makanan naik ±4,5%/tahun sejak 2020 */
  function faktorCukai(S) { var y = tahun(S); if (CUKAI[y]) return CUKAI[y]; return y < 2020 ? 1 : CUKAI[2026] * Math.pow(1.04, y - 2026); }
  function bulat(n, s) { return Math.max(s, Math.round(n / s) * s); }
  function hargaRokok(S, item, ilegal) {
    var bks = (ilegal || !ROKOK_2020[item.id]) ? bulat(item.harga || 12000, 500) : bulat(ROKOK_2020[item.id] * faktorCukai(S), 500); /* data game sudah disesuaikan ke tahun berjalan */
    var ecer = Math.max(500, Math.ceil(bks / (item.isi || 16) * 1.25 / 500) * 500); /* ecer selalu lebih mahal per batang */
    return { bks: bks, ecer: ecer };
  }

  function mnt(S) { return ((Math.floor(S.menit) % 1440) + 1440) % 1440; }
  function buka(S, j) {
    if (!j.jam) return true;
    var h = mnt(S) / 60, a = j.jam[0], b = j.jam[1];
    if (j.sahur && ramadan(S) && h >= 2 && h < 4.5) return true;
    return a < b ? (h >= a && h < b) : (h >= a || h < b);
  }
  function ramadan(S) { return !!(g.KK_KAL && g.KK_KAL.apakahRamadan && g.KK_KAL.apakahRamadan(S.hari) > 0); }
  function jamTeks(j) { if (!j.jam) return '24 jam'; function f(x) { return (x < 10 ? '0' : '') + (x % 24) + '.00'; } return f(j.jam[0]) + '–' + f(j.jam[1]); }
  function jenis(id) { return JENIS.filter(function (x) { return x.id === id; })[0] || null; }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 10000) / 10000; }
  function lokKey(S) { var o = S.ojek, l = (o && o.lokasi) || (S.rumah && S.rumah.wilayah) || {}; return (l.kecId || l.kabId || S.kota || '') + '|' + (l.desa || ''); }

  function menu(S, j) {
    var list;
    if (j.id === 'khas') {
      var kd = (g.KK_REAL && g.KK_REAL.kulinerDaerah) ? g.KK_REAL.kulinerDaerah(S) : { daftar: [] };
      list = kd.daftar.map(function (k) { return { id: k.id, nama: k.nama, h: k.harga || 20000, ky: k.kenyang || 0, mn: k.minum || 0, st: k.stamina || 0, minum: !k.kenyang && !!k.minum, sehat: !!k.sehat, mentah: true }; });
    } else list = j.menu.slice();
    var h = mnt(S) / 60;
    if (ramadan(S)) {
      if (h >= 16 && h < 19.5 && j.id !== 'minimarket') list = TAKJIL.concat(list);
      if (j.sahur && h >= 2 && h < 4.5) list = [SAHUR].concat(list);
    }
    return list.map(function (x) {
      var c = {}; for (var k in x) c[k] = x[k];
      c.harga = x.mentah ? Math.round(x.h * inflasi(S) / 500) * 500 : harga(S, x.h);
      return c;
    });
  }
  function daftar(S) {
    var key = lokKey(S) + '|' + S.hari;
    return JENIS.map(function (j) {
      var u = hash(key + '|' + j.id), km = Math.round((j.km[0] + u * (j.km[1] - j.km[0])) * 10) / 10;
      var mn = menu(S, j), hs = mn.filter(function (x) { return !x.minum && (x.ky || 0) >= 40; }).map(function (x) { return x.harga; });
      if (!hs.length) hs = mn.filter(function (x) { return (x.ky || 0) >= 20 || x.minum; }).map(function (x) { return x.harga; });
      var nm = j.nama;
      if (j.id === 'khas' && g.KK_REAL && g.KK_REAL.kulinerDaerah) nm = 'Kuliner Khas ' + g.KK_REAL.kulinerDaerah(S).label.split(' ')[0];
      if (j.id === 'minimarket') nm = hash(key + '|mm') < 0.5 ? 'Indomaret' : 'Alfamart'; /* P423 */
      return { id: j.id, nama: nm, ikon: j.ikon, ket: j.ket, km: km, buka: buka(S, j), jam: jamTeks(j), murah: hs.length ? Math.min.apply(null, hs) : 0, mahal: hs.length ? Math.max.apply(null, hs) : 0, colokan: !!j.colokan, rokok: j.rokok || null };
    });
  }
  function info(S, id) { return daftar(S).filter(function (x) { return x.id === id; })[0] || null; }

  function batas(v) { return Math.max(0, Math.min(100, v)); }
  function terapkan(S, x) {
    var d = S.diri;
    d.kenyang = batas((d.kenyang || 0) + (x.ky || 0));
    d.minum = batas((d.minum || 0) + (x.mn || 0));
    if (x.st) d.stamina = Math.min(g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100, (d.stamina || 0) + x.st);
    if (x.lemak) { d.kolesterol = Math.min(100, (d.kolesterol || 20) + 2); d.asamLambung = Math.min(100, (d.asamLambung || 15) + 1.5); }
    if (x.sehat) { d.asamLambung = Math.max(0, (d.asamLambung || 15) - 5); d.imun = Math.min(100, (d.imun == null ? 75 : d.imun) + 2); }
    if (!x.minum && g.KK_REAL && g.KK_REAL.catatMakan) g.KK_REAL.catatMakan(S, x.nama);
  }
  function catatBelanja(S, n) { S.hariIni = S.hariIni || {}; S.hariIni.pribadi = (S.hariIni.pribadi || 0) + n; }

  /* makan/minum di tempat, atau dibungkus (bekal) */
  function pesan(S, itemId, bungkus) {
    var t = S.diri.diTempat; if (!t) return 'Kamu tidak sedang di tempat makan.';
    var j = jenis(t.id); if (!j) return 'Tempat tidak dikenal.';
    if (!buka(S, j)) return j.nama + ' sudah tutup (buka ' + jamTeks(j) + ').';
    var x = menu(S, j).filter(function (m) { return m.id === itemId; })[0]; if (!x) return 'Menu tidak ada.';
    var by = g.KK_UANG.bayarPilihan(S, x.harga, t.nama + ': ' + x.nama + (bungkus ? ' (bungkus)' : ''), S._metodeBayar || 'dompet');
    if (by !== true) return by;
    catatBelanja(S, x.harga);
    if (bungkus) {
      S.diri.bekal = (S.diri.bekal || []).filter(function (b) { return b.basi > S.hari * 1440 + S.menit; });
      if (S.diri.bekal.length >= 6) S.diri.bekal.shift();
      S.diri.bekal.push({ nama: x.nama, ky: x.ky, mn: x.mn, st: x.st || 0, lemak: !!x.lemak, sehat: !!x.sehat, minum: !!x.minum, basi: S.hari * 1440 + S.menit + (x.minum ? 1440 : 720) });
      return { ok: true, teks: '🛍️ ' + x.nama + ' dibungkus (' + rpS(S, x.harga) + '). Makan kapan saja dari menu Aksi → Bekal.' };
    }
    terapkan(S, x);
    var lama = x.minum ? 6 : 15;
    t.piring = { nama: x.nama, minum: !!x.minum, sampai: S.hari * 1440 + S.menit + lama };
    return { ok: true, teks: (x.minum ? '🥤 Menikmati ' : '🍽️ Menyantap ') + x.nama + ' (' + rpS(S, x.harga) + ') · kenyang ' + Math.round(S.diri.kenyang) + '% · minum ' + Math.round(S.diri.minum) + '%.' };
  }
  function makanBekal(S, idx) {
    var b = S.diri.bekal || [], now = S.hari * 1440 + S.menit;
    var x = b[+idx]; if (!x) return 'Bekal tidak ada.';
    b.splice(+idx, 1);
    if (x.basi <= now) return { ok: true, teks: '🤢 ' + x.nama + ' sudah basi, terpaksa dibuang.' };
    terapkan(S, x);
    return { ok: true, teks: (x.minum ? '🥤 Minum ' : '🍽️ Makan bekal ') + x.nama + ' · kenyang ' + Math.round(S.diri.kenyang) + '%.' };
  }

  /* GoFood: satu-satunya cara beli tanpa datang (harga +12%, ongkir, tunggu ±35 menit) */
  function hargaGofood(S, x) { var mo = N.makanOjol || { tambahHarga: 1.12, ongkir: 8000 }; return Math.round(x.harga * mo.tambahHarga / 500) * 500 + Math.round((mo.ongkir || 8000) * inflasi(S) / 500) * 500; }
  function pesanGofood(S, jenisId, itemId) {
    var j = jenis(jenisId); if (!j) return 'Restoran tidak ditemukan.';
    if (!buka(S, j)) return j.nama + ' sedang tutup (buka ' + jamTeks(j) + ').';
    var x = menu(S, j).filter(function (m) { return m.id === itemId; })[0]; if (!x) return 'Menu tidak ada.';
    var biaya = hargaGofood(S, x), mo = N.makanOjol || { tunggu: 35 };
    var by = g.KK_UANG.bayarPilihan(S, biaya, 'GoFood ' + x.nama, S._metodeBayar || 'bank');
    if (by !== true) return by;
    catatBelanja(S, biaya);
    var d = S.diri; d.kiriman = d.kiriman || [];
    d.kiriman.push({ tiba: S.hari * 1440 + S.menit + (mo.tunggu || 35), kenyang: x.ky, minum: x.mn, nama: x.nama });
    return { ok: true, teks: '🛵 ' + x.nama + ' dipesan lewat GoFood (' + rp(biaya) + ' termasuk ongkir). Sampai ±' + (mo.tunggu || 35) + ' menit lagi.' };
  }

  /* rokok di warung / minimarket */
  function daftarRokok(S) {
    var t = S.diri.diTempat, j = t && jenis(t.id); if (!j || !j.rokok) return null;
    var dr = (g.KK_DIRI && g.KK_DIRI.daftarRokok) ? g.KK_DIRI.daftarRokok(S) : { legal: [], ilegal: [] };
    var kms = j.rokok === 'minimarket' ? ['bks', 'slop'] : ['ecer', 'bks', 'slop', 'bal', 'dus'];
    function isi(item, il) {
      var hr = hargaRokok(S, item, il);
      return { item: item, ilegal: il, ecer: hr.ecer, bks: hr.bks, kemasan: KEMASAN.filter(function (k) { return kms.indexOf(k.id) >= 0; }).map(function (k) {
        var ik = isiKemasan(item.isi || 16), nBks = k.id === 'bal' ? ik.balSlop * 10 : k.id === 'dus' ? ik.balSlop * 10 * ik.dusBal : k.bks;
        var ket = k.id === 'bal' ? ik.balSlop + ' slop' : k.id === 'dus' ? ik.dusBal + ' bal' : (k.ket || '');
        var hk = k.id === 'ecer' ? hr.ecer : nBks === 1 ? hr.bks : bulat(hr.bks * nBks * k.diskon, 1000);
        return { id: k.id, nama: k.nama, ket: ket, harga: hk, bks: nBks, batang: k.id === 'ecer' ? 1 : nBks * (item.isi || 16) };
      }) };
    }
    return { legal: dr.legal.map(function (x) { return isi(x, false); }), ilegal: j.rokok === 'warung' ? dr.ilegal.map(function (x) { return isi(x, true); }) : [] };
  }
  function beliRokok(S, id, kms) {
    var dr = daftarRokok(S); if (!dr) return 'Rokok hanya dijual di warung atau minimarket.';
    var r = dr.legal.concat(dr.ilegal).filter(function (x) { return x.item.id === id; })[0]; if (!r) return 'Rokok tidak dijual di sini.';
    var k = r.kemasan.filter(function (x) { return x.id === kms; })[0]; if (!k) return 'Kemasan tidak tersedia di sini.';
    var by = g.KK_UANG.bayarPilihan(S, k.harga, 'Rokok ' + r.item.nama + ' (' + k.nama + ')', S._metodeBayar || 'dompet');
    if (by !== true) return by;
    catatBelanja(S, k.harga);
    S.rokok = S.rokok || { stok: {}, hariIni: 0, efekSampai: 0, pola: 'off', tetapId: null, autoBeli: false, akumBatang: 0 };
    S.rokok.stok[id] = (S.rokok.stok[id] || 0) + k.batang;
    if (!S.rokok.tetapId) S.rokok.tetapId = id;
    var tot = Object.keys(S.rokok.stok).reduce(function (a, b) { return a + Math.max(0, S.rokok.stok[b] || 0); }, 0);
    return { ok: true, teks: '🚬 Beli ' + r.item.nama + ' 1 ' + k.nama.toLowerCase() + ' (' + rpS(S, k.harga) + ', +' + k.batang + ' btg). Stok: ' + tot + ' btg.' };
  }

  /* data untuk adegan */
  function infoAdegan(S) {
    var t = S && S.diri && S.diri.diTempat; if (!t) return null;
    var now = S.hari * 1440 + S.menit;
    return { jenis: t.id, nama: t.nama, kend: t.kend || null, parkirMulai: t.parkirMulai || 0, piring: (t.piring && t.piring.sampai > now) ? t.piring : null };
  }

  g.KK_TEMPAT = { JENIS: JENIS, KEMASAN: KEMASAN, jenis: jenis, daftar: daftar, info: info, menu: menu, buka: buka, jamTeks: jamTeks, pesan: pesan, makanBekal: makanBekal,
    hargaGofood: hargaGofood, pesanGofood: pesanGofood, daftarRokok: daftarRokok, beliRokok: beliRokok, infoAdegan: infoAdegan, ramadan: ramadan };
})(typeof window !== 'undefined' ? window : globalThis);
