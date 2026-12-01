/* kerja_distributor.js — P201: Supir distrik distributor rokok (dinas luar kota mingguan).
   Pemain jadi supir truk Hino long chassis. Satu truk berisi 3 orang: supir (pemain), sales, dan helper.
   Yang menurunkan dus di sub agent hanya supir. Senin muat di POS (sekitar 1 jam), keliling sub agent sesuai
   distrik order, menginap di penginapan distrik, dan pulang ke POS untuk closing. Semua sub agent wajib selesai
   dalam minggu itu; yang tertunda boleh disambung hari berikutnya.
   Gaji (nominal 2020, POS Ketapang): gaji pokok Rp2.860.000 (mengikuti UMK wilayah POS dan tahun game),
   tunjangan rumah Rp500.000/bulan, uang makan Rp25.000 per hari kerja, SPD Rp60.000 per hari di luar kota
   (hari dalam kota tidak dihitung). Uang makan dan SPD dirapel ke gaji bulanan. Tidak masuk tanpa surat dokter
   dipotong Rp100.000 per hari. SP1 → SP2 → SP3 → PHK; tiap SP berlaku 1 tahun sejak terbit.
   Nama perusahaan dan merek rokok di game ini samaran. */
(function (g) {
  'use strict';
  var KAL = function () { return g.KK_KAL; }, W = function () { return g.KK_WILAYAH; };
  var PERUSAHAAN = { id: 'smd', nama: 'PT Surya Mandala Distrindo', singkat: 'SMD', produk: 'rokok kretek', merek: ['Garda 16', 'Garda 12', 'Garda Filter'] };
  var TRUK = { id: 'hino_lc', nama: 'Hino Dutro 136 Long Chassis (box)', bentuk: 'truk' };
  /* nominal 2020 (POS Ketapang); dikali faktor upah tahun game */
  var NOMINAL = { pokok: 2860000, rumah: 500000, makan: 25000, spd: 60000, potongAbsen: 100000 };
  var UMK_DASAR_2026 = 3054552; /* UMK kabupaten Kalbar di data game; Pontianak lebih tinggi */
  var MUAT_MENIT = 60, CLOSING_MENIT = 30, SA_BUKA = 7 * 60, SA_TUTUP = 20 * 60 + 30;
  var POS_BUKA = 6 * 60, POS_MASUK_AKHIR = 10 * 60, SENIN_MASUK_AKHIR = 12 * 60;
  var BUNGKUS_PER_SLOP = 10, SLOP_PER_DUS = 60;
  var HARI_NAMA = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];

  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function acak(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function bulat(n, p) { return Math.round(n / p) * p; }
  function mnt(S) { return Math.floor(S.menit) % 1440; }
  function jamTeks(m) { m = Math.floor(m) % 1440; return ('0' + Math.floor(m / 60)).slice(-2) + '.' + ('0' + (m % 60)).slice(-2); }
  function dow(n) { return KAL().tgl(n).dow; }
  function hariKerja(n) { var d = dow(n); return d >= 1 && d <= 5; }
  function libur(n) { var K0 = KAL(); return !!(K0 && K0.hariIni && K0.hariIni(n).some(function (x) { return x.jenis === 'libur' || x.jenis === 'cuti'; })); }
  function seninDari(n) { var d = dow(n); return n - ((d + 6) % 7); }
  function titik(kab, kec, desa) { var w = W(); return w && w.cariTitik ? w.cariTitik(kab, kec, desa) : null; }
  function kecObj(kab, kec) { var w = W(), kb = w && w.kab ? w.kab(kab) : null; return kb ? kb.kec.filter(function (x) { return x.id === kec; })[0] || null : null; }
  function namaKec(kab, kec) { var k = kecObj(kab, kec); return k ? k.nama : kec; }
  function samaTitik(a, b) { return !!(a && b && a.kabId === b.kabId && a.kecId === b.kecId && a.desa === b.desa); }
  function lokPemain(S) { return g.KK_OJEK && g.KK_OJEK.lokasiSekarang ? g.KK_OJEK.lokasiSekarang(S) : null; }

  /* ---------- faktor upah: nominal 2020 → tahun game ---------- */
  var _fu2020 = null;
  function fu2020() { if (_fu2020 == null) { var SJ = g.KK_SEJARAH; _fu2020 = SJ && SJ.faktorUpah ? SJ.faktorUpah(KAL().dn(2020, 1, 1)) : 1; } return _fu2020; }
  function faktorNominal(S) { var SJ = g.KK_SEJARAH; return SJ && SJ.fu ? SJ.fu(S) / fu2020() : 1; }
  function nilai(S, v, p) { return bulat(v * faktorNominal(S), p || 1000); }
  function hargaBungkus(S) { var SJ = g.KK_SEJARAH; return bulat(38000 * (SJ && SJ.faktorRokok ? SJ.faktorRokok(S.hari) : 1), 100); }

  /* ---------- data POS dan distrik order ---------- */
  /* Distrik POS Ketapang disusun dari pengalaman nyata supir distrik (kenangan pemain). Sub agent per hari, penginapan, dan hari SPD. */
  var KTP = 'ketapang', KU = 'kayongutara';
  function sa(kec, n, kab) { return [kab || KTP, kec, n]; }
  var DISTRIK_KETAPANG = [
    { id: 'd1', nama: 'Distrik Order 1 · Kendawangan', ringkas: 'Kendawangan', hariLuar: 3, hari: [
      { spd: true, inap: [KTP, 'ktp_kendawangan'], sa: [sa('ktp_mhs', 2), sa('ktp_kendawangan', [1, 2])], ket: 'Muat, lalu ke Kendawangan sambil singgah sub agent di sepanjang jalan' },
      { spd: true, inap: [KTP, 'ktp_kendawangan'], sa: [sa('ktp_singkup', 3)], ket: 'Ke Singkup, lalu balik menginap di Kendawangan' },
      { spd: true, inap: null, sa: [sa('ktp_kendawangan', 1), sa('ktp_mhs', 3), sa('ktp_dpawan', 2)], ket: 'Pulang ke kota sambil singgah, masih dihitung SPD' },
      { spd: false, inap: null, sa: [sa('ktp_dpawan', 3), sa('ktp_bkayong', 2), sa('ktp_mpawan', 1)], ket: 'Sub agent dalam kota' },
      { spd: false, inap: null, sa: [sa('ktp_dpawan', 2), sa('ktp_bkayong', 2)], ket: 'Sub agent dalam kota, lalu closing' }
    ] },
    { id: 'd2', nama: 'Distrik Order 2 · Air Upas', ringkas: 'Air Upas', hariLuar: 5, hari: [
      { spd: true, inap: [KTP, 'ktp_aupas'], sa: [], ket: 'Muat, lalu perjalanan ke Air Upas (tanpa sub agent)' },
      { spd: true, inap: [KTP, 'ktp_aupas'], sa: [sa('ktp_singkup', 7)], ket: 'Singkup bagian dalam sampai SP2, pulang ke Air Upas sekitar maghrib' },
      { spd: true, inap: [KTP, 'ktp_aupas'], sa: [sa('ktp_mmata', 3), sa('ktp_aupas', [3, 4])], ket: 'Manis Mata, lalu sub agent di Air Upas dekat penginapan' },
      { spd: true, inap: [KTP, 'ktp_aupas'], sa: [sa('ktp_marau', 6)], ket: 'Ke Marau, balik ke Air Upas sore atau malam' },
      { spd: true, inap: null, sa: [], ket: 'Perjalanan pulang ke POS, lalu closing' }
    ] },
    { id: 'd3', nama: 'Distrik Order 3 · Sandai', ringkas: 'Sandai', hariLuar: 5, hari: [
      { spd: true, inap: [KTP, 'ktp_sandai'], sa: [], ket: 'Muat, lalu perjalanan ke Sandai lewat Siduk' },
      { spd: true, inap: [KTP, 'ktp_sandai'], sa: [sa('ktp_sandai', 3)], ket: 'Sub agent Sandai, dekat. Pulang paling awal (siang)' },
      { spd: true, inap: [KTP, 'ktp_sandai'], sa: [sa('ktp_slaur', 1), sa('ktp_shulu', 4)], ket: 'Ke Balai Berkuak (terjauh), mulai dari Laur' },
      { spd: true, inap: [KTP, 'ktp_smrayak'], sa: [sa('ktp_ntayap', 2)], ket: 'Pulang lewat Tayap, lanjut menginap di Sungai Melayu' },
      { spd: true, inap: null, sa: [sa('ktp_smrayak', 6)], ket: 'Sub agent Sungai Melayu, lalu pulang ke POS' }
    ] },
    { id: 'd4', nama: 'Distrik Order 4 · Kayong Utara (Sukadana)', ringkas: 'Sukadana', hariLuar: 4, hari: [
      { spd: true, inap: [KU, 'ku_sukadana'], sa: [sa('ktp_mpawan', 1), sa('ktp_mhu', 2), sa('ku_sukadana', 2, KU)], ket: 'Muat, lalu ke Sukadana sambil singgah sub agent' },
      { spd: true, inap: [KU, 'ku_sukadana'], sa: [sa('ku_shilir', 4, KU)], ket: 'Ke Melano, balik ke penginapan Sukadana' },
      { spd: true, inap: [KU, 'ku_sukadana'], sa: [sa('ku_seponti', 3, KU)], ket: 'Ke Paket 5 (Seponti), balik ke Sukadana' },
      { spd: true, inap: null, sa: [sa('ktp_dpawan', 3), sa('ktp_bkayong', 2)], ket: 'Balik ke Ketapang, sub agent kota. Masih dihitung SPD' },
      { spd: false, inap: null, sa: [sa('ktp_dpawan', 3), sa('ktp_bkayong', 2)], ket: 'Sub agent dalam kota, lalu closing' }
    ] }
  ];
  var POS = {
    ketapang: { id: 'ketapang', nama: 'POS Ketapang', status: 'POS', kab: KTP, kec: 'ktp_dpawan', desa: 'Sampit', kotaKec: ['ktp_dpawan', 'ktp_bkayong', 'ktp_mpawan'], umk: UMK_DASAR_2026, distrik: DISTRIK_KETAPANG },
    pontianak: { id: 'pontianak', nama: 'AO Pontianak', status: 'AO', kab: 'pontianak', kec: null, kotaKec: null, umk: 3250000, wilayah: ['kuburaya', 'mempawah', 'landak'] },
    singkawang: { id: 'singkawang', nama: 'POS Singkawang', status: 'POS', kab: 'singkawang', kec: null, kotaKec: null, umk: UMK_DASAR_2026, wilayah: ['sambas', 'bengkayang'] },
    sintang: { id: 'sintang', nama: 'POS Sintang', status: 'POS', kab: 'sintang', kec: null, kotaKec: null, umk: UMK_DASAR_2026, wilayah: ['melawi', 'sekadau'] }
  };
  /* distrik POS lain disusun otomatis dari kecamatan di sekitarnya (pola 3, 4, 5, dan 5 hari luar kota) */
  function haversine(a, b) { var R = 6371, dLa = (b.lat - a.lat) * Math.PI / 180, dLo = (b.lon - a.lon) * Math.PI / 180, x = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * Math.sin(dLo / 2) * Math.sin(dLo / 2); return 2 * R * Math.asin(Math.sqrt(x)); }
  function siapkanPos(p) {
    if (p.distrik) return p;
    var w = W(), kb = w && w.kab(p.kab); if (!kb) { p.distrik = []; return p; }
    var pusat = kb.kec[0]; p.kec = p.kec || pusat.id; p.desa = pusat.desa[0];
    var kota = kb.kec.filter(function (k) { return haversine(k, pusat) < 14; }).map(function (k) { return k.id; });
    p.kotaKec = kota.length ? kota : [pusat.id];
    var kand = [];
    [p.kab].concat(p.wilayah || []).forEach(function (kid) {
      var kk = w.kab(kid); if (!kk) return;
      kk.kec.forEach(function (k) { if (k.pulau || p.kotaKec.indexOf(k.id) >= 0 && kid === p.kab) return; kand.push({ kab: kid, kec: k.id, lat: k.lat, lon: k.lon, d: haversine(k, pusat) }); });
    });
    kand.sort(function (a, b) { return a.d - b.d; });
    var pakai = {}, dalam = p.kotaKec.map(function (k) { return [p.kab, k]; });
    function cariInap(min, max) { var c = kand.filter(function (x) { return x.d >= min && x.d <= max && !pakai[x.kec]; }); if (!c.length) c = kand.filter(function (x) { return !pakai[x.kec]; }); var x = c[Math.floor(c.length / 2)] || kand[0]; if (x) pakai[x.kec] = 1; return x; }
    function sekitar(inap, n) { return kand.filter(function (x) { return x.kec !== inap.kec; }).sort(function (u, v) { return haversine(u, inap) - haversine(v, inap); }).filter(function (x) { return haversine(x, inap) < 55; }).slice(0, n); }
    function diJalan(inap) { return kand.filter(function (x) { return x.d < inap.d - 8 && haversine(x, inap) + x.d < inap.d * 1.3; }).slice(-2); }
    function bagi(list, total) { var out = [], n = Math.max(1, list.length); list.forEach(function (x, i) { var j = Math.floor(total / n) + (i < total % n ? 1 : 0); if (j > 0) out.push([x.kab, x.kec, j]); }); return out; }
    function kotaSa(total) { return bagi(dalam.map(function (x) { return { kab: x[0], kec: x[1] }; }), total); }
    var a = cariInap(35, 70), b = cariInap(95, 150), c = cariInap(80, 140), d = cariInap(50, 90);
    var L = [];
    if (a) L.push({ id: 'd1', nama: 'Distrik Order 1 · ' + namaKec(a.kab, a.kec), ringkas: namaKec(a.kab, a.kec), hariLuar: 3, hari: [
      { spd: true, inap: [a.kab, a.kec], sa: bagi(diJalan(a).concat([a]), 4), ket: 'Muat, lalu berangkat sambil singgah sub agent' },
      { spd: true, inap: [a.kab, a.kec], sa: bagi(sekitar(a, 2), 4), ket: 'Sub agent di sekitar penginapan' },
      { spd: true, inap: null, sa: bagi(diJalan(a), 3).concat(kotaSa(2)), ket: 'Pulang ke kota sambil singgah, masih dihitung SPD' },
      { spd: false, inap: null, sa: kotaSa(6), ket: 'Sub agent dalam kota' },
      { spd: false, inap: null, sa: kotaSa(4), ket: 'Sub agent dalam kota, lalu closing' }] });
    [[b, 'd2'], [c, 'd3']].forEach(function (pv, i) {
      var x = pv[0]; if (!x) return; var sk = sekitar(x, 3);
      L.push({ id: pv[1], nama: 'Distrik Order ' + (i + 2) + ' · ' + namaKec(x.kab, x.kec), ringkas: namaKec(x.kab, x.kec), hariLuar: 5, hari: [
        { spd: true, inap: [x.kab, x.kec], sa: [], ket: 'Muat, lalu perjalanan ke penginapan distrik' },
        { spd: true, inap: [x.kab, x.kec], sa: bagi(sk.slice(0, 1).concat([x]), 6), ket: 'Sub agent di sekitar penginapan' },
        { spd: true, inap: [x.kab, x.kec], sa: bagi(sk.slice(1, 2).length ? sk.slice(1, 2) : [x], 5), ket: 'Sub agent lebih jauh, balik ke penginapan' },
        { spd: true, inap: [x.kab, x.kec], sa: bagi(sk.slice(2, 3).length ? sk.slice(2, 3) : [x], 5), ket: 'Sub agent sisi lain, balik ke penginapan' },
        { spd: true, inap: null, sa: bagi(diJalan(x), 3), ket: 'Perjalanan pulang ke POS sambil singgah, lalu closing' }] });
    });
    if (d) L.push({ id: 'd4', nama: 'Distrik Order 4 · ' + namaKec(d.kab, d.kec), ringkas: namaKec(d.kab, d.kec), hariLuar: 4, hari: [
      { spd: true, inap: [d.kab, d.kec], sa: bagi(diJalan(d).concat([d]), 5), ket: 'Muat, lalu berangkat sambil singgah sub agent' },
      { spd: true, inap: [d.kab, d.kec], sa: bagi(sekitar(d, 1).length ? sekitar(d, 1) : [d], 4), ket: 'Sub agent sekitar, balik ke penginapan' },
      { spd: true, inap: [d.kab, d.kec], sa: bagi(sekitar(d, 2).slice(1).length ? sekitar(d, 2).slice(1) : [d], 3), ket: 'Sub agent sisi lain, balik ke penginapan' },
      { spd: true, inap: null, sa: kotaSa(5), ket: 'Balik ke kota, sub agent kota. Masih dihitung SPD' },
      { spd: false, inap: null, sa: kotaSa(5), ket: 'Sub agent dalam kota, lalu closing' }] });
    p.distrik = L;
    return p;
  }
  function posDari(id) { var p = POS[id]; return p ? siapkanPos(p) : null; }
  function posUntukKota(kota) { return POS[kota] ? posDari(kota) : null; }
  function titikPos(p) { return titik(p.kab, p.kec, p.desa); }
  function dalamKota(p, t) { return !!(t && t.kabId === p.kab && p.kotaKec.indexOf(t.kecId) >= 0); }

  var NAMA_SA = ['Sinar Jaya', 'Maju Bersama', 'Sumber Rezeki', 'Harapan Baru', 'Usaha Mandiri', 'Berkah Abadi', 'Cahaya Baru', 'Mitra Usaha', 'Sentosa', 'Karya Baru', 'Bintang Terang', 'Rezeki Lancar', 'Hok Seng', 'Aneka Jaya', 'Sido Mulyo', 'Sinar Harapan', 'Jaya Makmur', 'Surya Baru', 'Sumber Makmur', 'Kurnia', 'Lestari', 'Bahagia', 'Mulia Jaya', 'Tunas Baru', 'Mekar Sari', 'Setia Kawan', 'Abadi Jaya', 'Barokah', 'Nusantara', 'Fajar Baru'];
  var NAMA_PENGINAPAN = ['Losmen Sederhana', 'Penginapan Harapan', 'Losmen Sri Rejeki', 'Wisma Bahagia', 'Penginapan Mekar'];
  var NAMA_KRU = { sales: ['Rizal', 'Hendra', 'Fajar', 'Yudi', 'Arif', 'Dodi'], helper: ['Ujang', 'Iwan', 'Bayu', 'Rian', 'Andi', 'Eko'] };
  function hashStr(s) { var h = 0; for (var i = 0; i < s.length; i++) h = ((h * 31) + s.charCodeAt(i)) >>> 0; return h; }
  function namaSa(kab, kec, idx) { return NAMA_SA[hashStr(kab + kec + idx) % NAMA_SA.length]; }
  function namaInap(kec) { return NAMA_PENGINAPAN[hashStr(kec) % NAMA_PENGINAPAN.length]; }

  /* ---------- state ---------- */
  function D(S) {
    if (!S.distrib) S.distrib = { aktif: false, pos: null, distrik: null, mulai: 0, mulaiKerja: 0, sp: [], absen: [], hadir: {}, bulan: null, minggu: null, fase: null, riwayat: [], slip: null, kru: null, truk: { km: 0, letak: 'pos' } };
    return S.distrib;
  }
  function aktif(S) { return !!(S && S.distrib && S.distrib.aktif); }
  function posKu(S) { var d = D(S); return d.pos ? posDari(d.pos) : null; }
  function distrikKu(S) { var p = posKu(S), d = D(S); return p ? p.distrik.filter(function (x) { return x.id === d.distrik; })[0] || null : null; }
  function kunciBulan(n) { var t = KAL().tgl(n); return t.y + '-' + t.m; }
  function bulanIni(S) { var d = D(S), k = kunciBulan(S.hari); if (!d.bulan || d.bulan.kunci !== k) { if (d.bulan && !d.bulan.dibayar) d.bulanTunda = d.bulan; d.bulan = { kunci: k, hadir: {}, spd: {}, potong: 0, ganti: 0, catatan: [], dibayar: false }; } return d.bulan; }
  /* wadah bulan untuk hari n (bulan berjalan atau bulan lalu yang belum dibayar) */
  function bulanUntuk(S, n) { var d = D(S), b = bulanIni(S); if (kunciBulan(n) === b.kunci) return b; return d.bulanTunda && d.bulanTunda.kunci === kunciBulan(n) ? d.bulanTunda : b; }
  function tandaiHadir(S, n) { var d = D(S); if (n == null) n = S.hari; if (!hariKerja(n) || n < d.mulaiKerja) return; d.hadir[n] = true; bulanUntuk(S, n).hadir[n] = true; }
  function tandaiSpd(S, n) { var d = D(S); if (n == null) n = S.hari; if (!hariKerja(n) || n < d.mulaiKerja) return; bulanUntuk(S, n).spd[n] = true; tandaiHadir(S, n); }
  function bayarTunda(S) { var d = D(S), t = d.bulanTunda; if (!t || t.dibayar) return null; var sl = bayarGaji(S, t); d.bulanTunda = null; return sl; }
  function teksSlip(sl) { return '💰 Gaji ' + PERUSAHAAN.singkat + ' bulan ' + sl.bulan + ' ditransfer ' + rp(sl.total) + ' (pokok ' + rp(sl.pokok) + ', tunjangan rumah ' + rp(sl.rumah) + ', makan ' + sl.hadir + ' hari ' + rp(sl.makan) + ', SPD ' + sl.hariSpd + ' hari ' + rp(sl.spd) + (sl.potong ? ', potongan ' + rp(sl.potong) : '') + (sl.ganti ? ', ganti selisih ' + rp(sl.ganti) : '') + ').' + (sl.utang ? ' Sisa ganti rugi ' + rp(sl.utang) + ' dipotong bulan depan.' : ''); }

  /* ---------- SP ---------- */
  function spAktif(S) { var d = D(S); return (d.sp || []).filter(function (x) { return S.hari - x.hari < 365; }).sort(function (a, b) { return b.lv - a.lv; })[0] || null; }
  function terbitSp(S, alasan) {
    var d = D(S), a = spAktif(S), lv = a ? a.lv + 1 : 1;
    if (lv >= 4) { var t = phk(S, alasan); return { lv: 4, teks: t }; }
    d.sp.push({ lv: lv, hari: S.hari, alasan: alasan });
    return { lv: lv, teks: '📄 Kamu menerima SP' + lv + ': ' + alasan + ' Berlaku 1 tahun. Selama SP belum putih, reward kuartal tidak cair.' };
  }
  function phk(S, alasan) {
    var d = D(S), b = bulanIni(S); bayarTunda(S); bayarGaji(S, b, true);
    d.aktif = false; d.minggu = null; d.fase = null; d.truk.letak = 'pos';
    return '🚫 PHK dari ' + PERUSAHAAN.nama + ': ' + alasan + ' (SP3 masih berlaku). Gaji bulan berjalan dibayar sampai hari ini.';
  }

  /* ---------- gaji bulanan (dirapel) ---------- */
  function gajiPokok(S, p) { p = p || posKu(S); return bulat(NOMINAL.pokok * faktorNominal(S) * ((p && p.umk) || UMK_DASAR_2026) / UMK_DASAR_2026, 1000); }
  function tarif(S) { var p = posKu(S) || POS.ketapang; return { pokok: gajiPokok(S, p), rumah: nilai(S, NOMINAL.rumah), makan: nilai(S, NOMINAL.makan, 500), spd: nilai(S, NOMINAL.spd, 500), potong: nilai(S, NOMINAL.potongAbsen) }; }
  function hariDalamBulan(y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); }
  function bayarGaji(S, b, sebagian) {
    var d = D(S); if (!b || b.dibayar) return null;
    var pr = b.kunci.split('-'), y = +pr[0], m = +pr[1], nHari = hariDalamBulan(y, m), awal = KAL().dn(y, m, 1), akhir = awal + nHari - 1;
    var dari = Math.max(awal, d.mulaiKerja || d.mulai), sampai = sebagian ? Math.min(akhir, S.hari) : akhir, porsi = Math.max(0, Math.min(1, (sampai - dari + 1) / nHari));
    var tf = tarif(S), hadir = Object.keys(b.hadir).length, spd = Object.keys(b.spd).length;
    var pokok = bulat(tf.pokok * porsi, 1000), rumah = bulat(tf.rumah * porsi, 1000), makan = hadir * tf.makan, uspd = spd * tf.spd;
    var utangLalu = d.utang || 0, kotor = pokok + rumah + makan + uspd - b.potong - b.ganti - utangLalu, total = Math.max(0, kotor);
    d.utang = kotor < 0 ? -kotor : 0; /* sisa ganti rugi yang melebihi gaji dipotong bulan berikutnya */
    b.dibayar = true;
    if (total > 0) { S.bank.saldo = (S.bank.saldo || 0) + total; if (g.KK_MOTOR && g.KK_MOTOR.catatBank) g.KK_MOTOR.catatBank(S, 'Gaji ' + PERUSAHAAN.singkat + ' ' + b.kunci, total); S.penghasilanBulanIni = (S.penghasilanBulanIni || 0) + total; }
    d.slip = { bulan: b.kunci, pokok: pokok, rumah: rumah, makan: makan, hadir: hadir, spd: uspd, hariSpd: spd, potong: b.potong, ganti: b.ganti + utangLalu, total: total, utang: d.utang };
    return d.slip;
  }

  /* ---------- lamaran ---------- */
  function bisaLamar(S) {
    var p = posUntukKota(S.kota);
    if (!p) return { ok: false, ket: 'Lowongan supir distrik hanya ada di AO Pontianak, POS Ketapang, POS Singkawang, dan POS Sintang. Pindah domisili ke salah satu kota itu dulu.' };
    if (S.karier && S.karier.id) return { ok: false, ket: 'Kamu masih terikat kerja kantor. Resign dulu.' };
    if (S.kerjaSupir && S.kerjaSupir.aktif) return { ok: false, ket: 'Kamu masih jadi supir ekspedisi. Resign dulu.' };
    return { ok: true, pos: p, ket: '' };
  }
  function lamar(S, distrikId) {
    var d = D(S), cek = bisaLamar(S); if (d.aktif) return 'Kamu sudah bekerja sebagai supir distrik.';
    if (!cek.ok) return cek.ket;
    var p = cek.pos, ds = p.distrik.filter(function (x) { return x.id === distrikId; })[0]; if (!ds) return 'Distrik tidak ditemukan.';
    var senin = dow(S.hari) === 1 && mnt(S) < SENIN_MASUK_AKHIR - 60 ? S.hari : seninDari(S.hari) + 7;
    d.aktif = true; d.pos = p.id; d.distrik = ds.id; d.mulai = S.hari; d.mulaiKerja = senin; d.minggu = null; d.fase = null; d.hadir = {}; d.absen = [];
    d.kru = { sales: NAMA_KRU.sales[acak(0, NAMA_KRU.sales.length - 1)], helper: NAMA_KRU.helper[acak(0, NAMA_KRU.helper.length - 1)] };
    d.truk = { km: acak(40000, 160000), letak: 'pos' };
    bulanIni(S);
    return { ok: true, teks: '🚛 Diterima jadi supir distrik ' + PERUSAHAAN.nama + ' (' + p.nama + '), ' + ds.nama + '. Truk: ' + TRUK.nama + '. Sales ' + d.kru.sales + ', helper ' + d.kru.helper + '. Mulai kerja Senin, ' + namaHari(senin) + (senin === S.hari ? ' (hari ini)' : '') + '. Datang ke POS pukul 06.00–12.00 untuk muat barang.' };
  }
  function namaHari(n) { var t = KAL().tgl(n), B = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']; return t.d + ' ' + B[t.m - 1] + ' ' + t.y; }
  function resign(S) {
    var d = D(S); if (!d.aktif) return 'Kamu tidak sedang bekerja sebagai supir distrik.';
    if (dinas(S)) return 'Kamu masih dalam minggu dinas. Selesaikan closing di POS dulu.';
    bayarTunda(S); bayarGaji(S, bulanIni(S), true);
    d.aktif = false; d.minggu = null; d.fase = null;
    return { ok: true, teks: 'Kamu resign dari ' + PERUSAHAAN.nama + '. Gaji bulan berjalan sudah dibayar sampai hari ini.' };
  }

  /* ---------- minggu dinas ---------- */
  function buatMinggu(S, senin) {
    var ds = distrikKu(S), stops = [], idx = 0;
    ds.hari.forEach(function (h, hi) {
      h.sa.forEach(function (sp) {
        var n = Array.isArray(sp[2]) ? acak(sp[2][0], sp[2][1]) : sp[2], kc = kecObj(sp[0], sp[1]); if (!kc) return;
        for (var i = 0; i < n; i++) {
          var desa = kc.desa[(i * 3 + hi) % kc.desa.length], dus = acak(2, 8), pk = posKu(S);
          /* jalan desa ke sub agent pedalaman (sampai SP/satuan pemukiman) menambah jarak di luar titik desa */
          var ekstra = pk && pk.kab === sp[0] && pk.kotaKec.indexOf(sp[1]) >= 0 ? acak(1, 4) : (kc.medan === 'rusak' || kc.medan === 'tanah') ? acak(10, 22) : acak(6, 14);
          stops.push({ id: 's' + (idx++), hari: hi, kab: sp[0], kec: sp[1], desa: desa, nama: 'SA ' + namaSa(sp[0], sp[1], i + hi * 7), dus: dus, ekstra: ekstra, status: 'belum' });
        }
      });
    });
    var total = stops.reduce(function (t, x) { return t + x.dus; }, 0);
    return { senin: senin, muat: false, berangkat: false, selesai: false, stops: stops, dus: total, sisaDus: 0, selisihSlop: 0, lok: { jenis: 'pos' }, catatan: [] };
  }
  function minggu(S) { var d = D(S); return d.minggu; }
  /* sedang dinas: sudah berangkat dari POS dan belum closing */
  function dinas(S) { var w = minggu(S); return !!(aktif(S) && w && w.berangkat && !w.selesai); }
  function letakTruk(S) { var w = minggu(S), p = posKu(S); if (!w || !w.berangkat || w.selesai) return titikPos(p); return w.lok.titik || titikPos(p); }
  function bersamaTruk(S) { if (!aktif(S) || !S.diri || S.diri.posisi === 'kos') return false; return samaTitik(lokPemain(S), letakTruk(S)); }
  function diPos(S) { var p = posKu(S); return !!(p && S.diri && S.diri.posisi !== 'kos' && samaTitik(lokPemain(S), titikPos(p))); }
  function hariKeMinggu(S) { var w = minggu(S); return w ? Math.max(0, Math.min(4, S.hari - w.senin)) : 0; }
  function inapHari(S, hi) { var ds = distrikKu(S), h = ds && ds.hari[hi]; return h && h.inap ? { kab: h.inap[0], kec: h.inap[1] } : null; }
  function daftarInap(S) { var ds = distrikKu(S), out = [], ada = {}; (ds ? ds.hari : []).forEach(function (h) { if (h.inap && !ada[h.inap[1]]) { ada[h.inap[1]] = 1; out.push({ kab: h.inap[0], kec: h.inap[1] }); } }); return out; }
  function titikInap(i) { var kc = kecObj(i.kab, i.kec); return titik(i.kab, i.kec, kc ? kc.desa[kc.desa.length > 1 ? 1 : 0] : null); }
  function stopSisa(S) { var w = minggu(S); return w ? w.stops.filter(function (x) { return x.status === 'belum'; }) : []; }

  /* cek masuk ke POS (dari rumah) */
  function cekKePos(S) {
    var d = D(S), p = posKu(S); if (!aktif(S)) return 'Kamu belum bekerja sebagai supir distrik.';
    if (S.kota !== p.kab) return 'POS-mu ada di ' + p.nama + '.';
    if (S.hari < d.mulaiKerja) return 'Kamu mulai kerja Senin, ' + namaHari(d.mulaiKerja) + '. Datang ke POS pukul 06.00–12.00.';
    if (dinas(S) && !samaTitik(letakTruk(S), titikPos(p))) return 'Truk masih di luar kota bersamamu. Lanjutkan dinas.';
    if (diPos(S)) return 'Kamu sudah di POS.';
    if (S.ojek && S.ojek.online) return 'Matikan aplikasi driver dulu.';
    if (S.travel && S.travel.aktif) return 'Selesaikan Travel dulu.';
    if ((S.diri.stamina || 0) < 15) return 'Stamina terlalu rendah. Istirahat dulu.';
    return null;
  }
  /* tiba di POS: tandai hadir, siapkan minggu baru di hari Senin */
  function masukPos(S) {
    var d = D(S), w = minggu(S), m = mnt(S), kabar = [];
    if (hariKerja(S.hari) && S.hari >= d.mulaiKerja) {
      var batas = dow(S.hari) === 1 ? SENIN_MASUK_AKHIR : POS_MASUK_AKHIR;
      if (m >= POS_BUKA && m <= batas) { tandaiHadir(S); kabar.push('Absen masuk pukul ' + jamTeks(m) + '.'); }
      else if (m > batas && !d.hadir[S.hari]) kabar.push('Sudah lewat jam masuk (' + jamTeks(batas) + '). Hari ini tetap dihitung tidak masuk.');
    }
    if ((!w || w.selesai) && dow(S.hari) === 1 && S.hari >= d.mulaiKerja && m <= SENIN_MASUK_AKHIR) {
      if (!w || w.senin !== S.hari) { d.minggu = w = buatMinggu(S, S.hari); }
    }
    if (w && !w.selesai) { w.lok = { jenis: 'pos', titik: titikPos(posKu(S)) }; }
    if (w && !w.selesai && !w.muat) kabar.push('Muatan ' + distrikKu(S).ringkas + ' minggu ini ' + w.dus + ' dus untuk ' + w.stops.length + ' sub agent. Muat ke truk dulu (±1 jam).');
    else if (w && !w.selesai && !w.berangkat) kabar.push('Truk sudah termuat ' + w.dus + ' dus. Siap berangkat.');
    else if (w && w.berangkat && !w.selesai) kabar.push(stopSisa(S).length ? 'Masih ada ' + stopSisa(S).length + ' sub agent minggu ini.' : 'Semua sub agent selesai. Lakukan closing.');
    else if (!w || w.selesai) kabar.push(hariKerja(S.hari) ? 'Belum ada jadwal distrik hari ini. Bantu di gudang POS.' : 'Hari ini libur.');
    return kabar.join(' ');
  }

  /* ---------- fase muat, bongkar, closing (animasi yang memakan waktu) ---------- */
  function mulaiMuat(S) {
    var d = D(S), w = minggu(S);
    if (!w || w.selesai) return 'Belum ada muatan minggu ini.';
    if (w.muat) return 'Truk sudah termuat.';
    if (!diPos(S)) return 'Muat dilakukan di gudang POS.';
    d.fase = { jenis: 'muat', total: MUAT_MENIT, sisa: MUAT_MENIT, mult: MUAT_MENIT / 16 };
    return { ok: true, teks: '📦 Memuat ' + w.dus + ' dus ' + PERUSAHAAN.merek[0] + ' dan lainnya ke truk Hino (±1 jam).' };
  }
  function selesaiMuat(S) { var d = D(S), w = minggu(S); d.fase = null; if (w) w.muat = true; return '📦 Muat selesai. ' + (w ? w.dus : 0) + ' dus siap diantar ke ' + (w ? w.stops.length : 0) + ' sub agent. Berangkat sesuai jadwal.'; }
  function stopIni(S) { var w = minggu(S); return w && w.lok && w.lok.jenis === 'sa' ? w.stops.filter(function (x) { return x.id === w.lok.id; })[0] || null : null; }
  function mulaiBongkar(S, cepat) {
    var d = D(S), st = stopIni(S); if (!st) return 'Kamu tidak sedang di sub agent.';
    if (st.status !== 'belum') return 'Pesanan sub agent ini sudah diturunkan.';
    var m = mnt(S); if (m < SA_BUKA || m > SA_TUTUP) return st.nama + ' sudah tutup (buka 07.00–20.30). Lanjut besok, atau menginap dulu.';
    if ((S.diri.stamina || 0) < 8) return 'Stamina habis. Istirahat dulu sebelum menurunkan dus.';
    var menit = cepat ? st.dus * 2 + 12 : st.dus * 3 + 25; /* nota, tagihan, dan order minggu depan diurus sales */
    d.fase = { jenis: 'bongkar', total: menit, sisa: menit, mult: Math.max(2, menit / 12), stop: st.id, cepat: !!cepat };
    return { ok: true, teks: (cepat ? '📦 Turunkan cepat ' : '📦 Turunkan dan cek nota ') + st.dus + ' dus di ' + st.nama + ' (±' + menit + ' menit). ' + D(S).kru.sales + ' mengurus nota dan tagihan.' };
  }
  function selesaiBongkar(S) {
    var d = D(S), f = d.fase, w = minggu(S); d.fase = null; if (!f || !w) return '';
    var st = w.stops.filter(function (x) { return x.id === f.stop; })[0]; if (!st) return '';
    st.status = 'selesai'; st.selesaiHari = S.hari;
    if (S.diri) { S.diri.stamina = Math.max(0, (S.diri.stamina || 0) - Math.round(st.dus * 0.8)); S.diri.minum = Math.max(0, (S.diri.minum || 0) - st.dus); }
    var p = f.cepat ? 0.12 : 0, info = ''; /* cek nota: barang pas; selisih hanya dari turunkan cepat */
    if (Math.random() < p) { var sl = f.cepat ? acak(1, 3) : 1; w.selisihSlop += sl; w.catatan.push(st.nama + ': selisih ' + sl + ' slop'); }
    tandaiHadir(S); if (!dalamKota(posKu(S), titik(st.kab, st.kec, st.desa))) tandaiSpd(S);
    var sisa = stopSisa(S).length;
    info = '✅ ' + st.dus + ' dus diterima ' + st.nama + ' (' + st.desa + ').' + (sisa ? ' Sisa ' + sisa + ' sub agent minggu ini.' : ' Semua sub agent minggu ini selesai. Pulang ke POS untuk closing.');
    return info;
  }
  function mulaiClosing(S) {
    var d = D(S), w = minggu(S);
    if (!w || !w.berangkat || w.selesai) return 'Tidak ada minggu dinas yang perlu closing.';
    if (!diPos(S)) return 'Closing dilakukan di POS.';
    var sisa = stopSisa(S).length;
    var ke = S.hari - w.senin;
    if (sisa && !(ke > 4 || (ke === 4 && mnt(S) >= 12 * 60))) return 'Masih ada ' + sisa + ' sub agent. Closing dengan sub agent tertinggal baru bisa Jumat siang.';
    d.fase = { jenis: 'closing', total: CLOSING_MENIT, sisa: CLOSING_MENIT, mult: 3 };
    return { ok: true, teks: '🧾 Closing: setor nota, hitung sisa barang di truk bersama kepala gudang (±30 menit).' };
  }
  function selesaiClosing(S) {
    var d = D(S), w = minggu(S); d.fase = null; if (!w) return '';
    var b = bulanIni(S), sisa = stopSisa(S), alasan = [], kabar = [], telat = S.hari - w.senin > 4;
    w.selesai = true; w.lok = { jenis: 'pos', titik: titikPos(posKu(S)) }; d.truk.letak = 'pos';
    if (w.selisihSlop > 0) {
      var ganti = w.selisihSlop * BUNGKUS_PER_SLOP * hargaBungkus(S);
      b.ganti += ganti; alasan.push('selisih barang ' + w.selisihSlop + ' slop');
      kabar.push('Selisih ' + w.selisihSlop + ' slop di truk. Wajib ganti ' + rp(ganti) + ' (dipotong dari gaji).');
    }
    if (sisa.length) { alasan.push(sisa.length + ' sub agent tidak dikunjungi'); kabar.push(sisa.length + ' sub agent tidak terlayani minggu ini.'); }
    if (telat) { alasan.push('closing terlambat lewat hari Jumat'); }
    if (alasan.length) { var sp = terbitSp(S, alasan.join(', ') + '.'); kabar.push(sp.teks); }
    else kabar.push('Barang pas, semua sub agent terlayani. Kerja bagus!');
    d.riwayat.unshift({ senin: w.senin, distrik: d.distrik, sa: w.stops.length, selesai: w.stops.length - sisa.length, dus: w.dus, selisih: w.selisihSlop, closing: S.hari });
    d.riwayat = d.riwayat.slice(0, 12);
    if (d.aktif) tandaiHadir(S);
    return '🧾 Closing ' + distrikKu(S).ringkas + ' selesai. ' + kabar.join(' ');
  }
  /* muat di Jumat (atau akhir pekan) untuk Senin depan */
  function muatAwal(S) {
    var d = D(S), w = minggu(S);
    if (!diPos(S)) return 'Muat dilakukan di gudang POS.';
    if (w && !w.selesai) return 'Minggu ini belum closing.';
    var dw = dow(S.hari); if (!(dw === 5 || dw === 6 || dw === 0)) return 'Muat untuk Senin depan bisa dilakukan Jumat sampai Minggu, setelah closing.';
    var senin = seninDari(S.hari) + 7;
    d.minggu = buatMinggu(S, senin); d.minggu.lok = { jenis: 'pos', titik: titikPos(posKu(S)) };
    return mulaiMuat(S);
  }

  /* ---------- perjalanan dengan truk ---------- */
  var KEC_TRUK = 48;
  function rencanaJalan(S, tujT, ekstra) {
    var w = W(), asal = lokPemain(S) || letakTruk(S);
    var km = Math.max(1.5, (w && w.jarakKm ? w.jarakKm(asal, tujT) : 10) + (ekstra || 0)), md = w && w.medanJalan ? w.medanJalan(asal, tujT) : { kec: 1 };
    var menit = Math.max(8, Math.round(km / (KEC_TRUK * (md.kec || 1)) * 60));
    if (menit > 180) menit += Math.floor(menit / 180) * 20; /* istirahat ngopi tiap ±3 jam menyetir */
    return { asal: asal, tujT: tujT, km: Math.round(km * 10) / 10, menit: menit, medan: md };
  }
  function cekJalan(S) {
    var d = D(S), w = minggu(S);
    if (!aktif(S)) return 'Kamu belum bekerja sebagai supir distrik.';
    if (!w || w.selesai) return 'Tidak ada jadwal dinas aktif.';
    if (!w.muat) return 'Truk belum dimuat.';
    if (!bersamaTruk(S)) return 'Kamu tidak sedang bersama truk.';
    if (d.fase) return 'Selesaikan bongkar muat dulu.';
    if ((S.diri.stamina || 0) < 6) return 'Stamina habis. Istirahat atau tidur dulu sebelum menyetir.';
    if (w.lok.jenis === 'pos' && !w.berangkat && S.hari < w.senin) return 'Jadwal berangkat Senin, ' + namaHari(w.senin) + '.';
    return null;
  }
  /* tujuan: 'sa:<id>', 'inap:<kec>', 'pos' */
  function jalan(S, tujuan) {
    var er = cekJalan(S); if (er) return er;
    var w = minggu(S), p = posKu(S), tujT = null, nama = '', meta = {};
    if (tujuan.indexOf('sa:') === 0) {
      var st = w.stops.filter(function (x) { return x.id === tujuan.slice(3); })[0]; if (!st || st.status !== 'belum') return 'Sub agent itu sudah selesai.';
      if (st.hari > hariKeMinggu(S)) return st.nama + ' dijadwalkan hari ' + HARI_NAMA[st.hari] + '. Pesanan sub agent baru dilayani sesuai hari jadwalnya (yang tertunda boleh disusul hari berikutnya).';
      tujT = titik(st.kab, st.kec, st.desa); nama = st.nama + ', ' + st.desa; meta = { jenis: 'sa', id: st.id };
    } else if (tujuan.indexOf('inap:') === 0) {
      var ip = daftarInap(S).filter(function (x) { return x.kec === tujuan.slice(5); })[0]; if (!ip) return 'Penginapan tidak ditemukan.';
      tujT = titikInap(ip); nama = namaInap(ip.kec) + ' ' + namaKec(ip.kab, ip.kec); meta = { jenis: 'inap', kec: ip.kec, kab: ip.kab };
    } else { tujT = titikPos(p); nama = p.nama; meta = { jenis: 'pos' }; }
    if (!tujT) return 'Lokasi tujuan tidak ditemukan.';
    if (samaTitik(lokPemain(S), tujT)) {
      if (w.lok && w.lok.jenis === meta.jenis && (w.lok.id || w.lok.kec) === (meta.id || meta.kec)) return 'Kamu sudah di ' + nama + '.';
      w.lok = { jenis: meta.jenis, id: meta.id, kec: meta.kec, kab: meta.kab, titik: tujT };
      return { ok: true, langsung: true, teks: '📍 ' + nama + ' ada di tempat yang sama. Truk sudah di sini.' };
    }
    var stE = meta.jenis === 'sa' ? w.stops.filter(function (x) { return x.id === meta.id; })[0] : null;
    var rc = rencanaJalan(S, tujT, stE ? stE.ekstra : 0); rc.tujuan = meta; rc.nama = nama;
    w.berangkat = true; w.lok = { jenis: 'jalan' };
    return { ok: true, rencana: rc, teks: '🚛 Menyetir truk Hino ke ' + nama + ', ' + rc.km + ' km (±' + Math.round(rc.menit / 6) / 10 + ' jam). ' + D(S).kru.sales + ' dan ' + D(S).kru.helper + ' ikut di kabin.' };
  }
  function tiba(S, rc) {
    var d = D(S), w = minggu(S), p = posKu(S); if (!w) return { teks: 'Tiba.', titik: rc.tujT };
    if (S.diri) { S.diri.stamina = Math.max(0, (S.diri.stamina || 0) - Math.round(rc.km / 16)); S.diri.kenyang = Math.max(0, (S.diri.kenyang || 0) - Math.round(rc.km / 30)); S.diri.minum = Math.max(0, (S.diri.minum || 0) - Math.round(rc.km / 30)); }
    d.truk.km += rc.km;
    var t = rc.tujuan || {}, teks;
    w.lok = { jenis: t.jenis, id: t.id, kec: t.kec, kab: t.kab, titik: rc.tujT };
    tandaiHadir(S); if (!dalamKota(p, rc.tujT)) tandaiSpd(S);
    if (t.jenis === 'sa') {
      var st = w.stops.filter(function (x) { return x.id === t.id; })[0], m = mnt(S);
      teks = '📍 Tiba di ' + rc.nama + ' pukul ' + jamTeks(m) + '. Pesanan ' + st.dus + ' dus.' + (m < SA_BUKA ? ' Sub agent buka pukul 07.00.' : m > SA_TUTUP ? ' Sub agent sudah tutup, datang lagi besok.' : ' Turunkan dus.');
    } else if (t.jenis === 'inap') { var sisaHari = w.stops.filter(function (x) { return x.status === 'belum' && x.hari <= hariKeMinggu(S); }).length; teks = '🛏️ Tiba di ' + rc.nama + ' pukul ' + jamTeks(mnt(S)) + '. Penginapan ditanggung kantor.' + (sisaHari ? ' Masih ada ' + sisaHari + ' sub agent jadwal hari ini.' : ' Jadwal hari ini beres, istirahat dan lanjut besok pagi.'); }
    else { d.truk.letak = 'pos'; teks = '🏢 Truk tiba di ' + p.nama + ' pukul ' + jamTeks(mnt(S)) + '.' + (stopSisa(S).length ? ' Masih ada ' + stopSisa(S).length + ' sub agent minggu ini.' : ' Semua sub agent selesai, lakukan closing.'); }
    return { teks: teks, titik: rc.tujT };
  }

  /* ---------- tidur di penginapan ---------- */
  var HOTEL = 150000;
  function cekTidur(S, hotel) {
    var w = minggu(S);
    if (!w || w.lok.jenis !== 'inap' || !bersamaTruk(S)) return 'Tidur hanya bisa di penginapan distrik.';
    if (hotel && ((S.uang && S.uang.dompet) || 0) + ((S.bank && S.bank.saldo) || 0) < nilai(S, HOTEL)) return 'Uang tidak cukup untuk hotel (' + rp(nilai(S, HOTEL)) + ').';
    return null;
  }
  function bayarHotel(S) {
    var h = nilai(S, HOTEL), sisa = h;
    if (S.uang && S.uang.dompet > 0) { var a = Math.min(S.uang.dompet, sisa); S.uang.dompet -= a; sisa -= a; }
    if (sisa > 0) { S.bank.saldo -= sisa; if (g.KK_MOTOR && g.KK_MOTOR.catatBank) g.KK_MOTOR.catatBank(S, 'Hotel saat dinas', -sisa); }
    S.hariIni.pribadi = (S.hariIni.pribadi || 0) + h;
    if (S.diri) { S.diri.kesehatan = Math.min(100, (S.diri.kesehatan == null ? 100 : S.diri.kesehatan) + 2); }
    return h;
  }

  /* ---------- kunci kegiatan lain ---------- */
  function terkunci(S) {
    if (!aktif(S)) return null;
    var w = minggu(S);
    if (dinas(S) && (bersamaTruk(S) || !(w.lok && w.lok.jenis === 'pos'))) return 'Kamu sedang dinas distributor (' + distrikKu(S).ringkas + '). Ojol, kedai, dan kendaraan pribadi tidak bisa dipakai sampai closing.';
    if (D(S).fase) return 'Sedang bongkar muat di POS.';
    return null;
  }
  function kunciPulang(S) {
    if (!dinas(S) || !bersamaTruk(S)) return null;
    var w = minggu(S);
    if (w.lok && w.lok.jenis === 'pos') return null;
    return 'Kamu sedang dinas bersama truk di ' + (w.lok.titik ? (w.lok.titik.kecNama || w.lok.titik.kabNama) : 'jalan') + '. Bawa truk ke penginapan atau pulang ke POS dulu.';
  }

  /* ---------- pergantian hari ---------- */
  function gantiHari(S, nLama, nBaru) {
    var d = S.distrib; if (!d || !d.aktif) return [];
    var kabar = [], w = d.minggu, p = posKu(S); bulanIni(S);
    /* bangun di penginapan luar kota: hari itu hadir dan dihitung SPD */
    if (w && w.berangkat && !w.selesai && bersamaTruk(S) && w.lok.titik && !dalamKota(p, w.lok.titik)) tandaiSpd(S, nBaru);
    /* absensi hari kerja kemarin */
    if (hariKerja(nLama) && nLama >= d.mulaiKerja && !libur(nLama) && !d.hadir[nLama]) {
      var b = bulanUntuk(S, nLama), sakit = !!(S.diri && (S.diri.sakit || (S.diri.kesehatan != null && S.diri.kesehatan < 35)));
      if (sakit) { d.absen.push({ hari: nLama, ket: 'sakit' }); kabar.push('🩺 Kemarin tidak masuk kerja distrik, izin sakit dengan surat dokter. Gaji pokok tetap.'); }
      else {
        var pt = tarif(S).potong; b.potong += pt; d.absen.push({ hari: nLama, ket: 'tanpa keterangan' });
        kabar.push('⚠️ Kemarin tidak masuk kerja distrik tanpa keterangan. Potongan ' + rp(pt) + '.');
        /* tiap 3 hari mangkir (dalam 30 hari, dihitung sejak SP mangkir terakhir) naik satu tingkat SP */
        var spM = (d.sp || []).filter(function (x) { return /mangkir/.test(x.alasan); }).map(function (x) { return x.hari; }), sejak = spM.length ? Math.max.apply(null, spM) : -1;
        var tk = d.absen.filter(function (x) { return x.ket !== 'sakit' && nBaru - x.hari <= 30 && x.hari > sejak; }).length;
        if (tk >= 3) kabar.push(terbitSp(S, 'mangkir ' + tk + ' hari tanpa keterangan.').teks);
      }
      d.absen = d.absen.filter(function (x) { return nBaru - x.hari <= 60; });
    }
    if (!d.aktif) return kabar;
    /* truk ditinggal di luar POS (misal pemain dirawat atau pulang sendiri): kantor menyuruh supir cadangan membawa truk pulang */
    if (w && w.berangkat && !w.selesai && w.lok && w.lok.jenis !== 'pos' && !bersamaTruk(S)) {
      var skt = !!(S.diri && (S.diri.sakit || (S.diri.kesehatan != null && S.diri.kesehatan < 35)));
      var sisaT = stopSisa(S).length; w.selesai = true; w.lok = { jenis: 'pos', titik: titikPos(p) }; d.truk.letak = 'pos'; d.fase = null;
      d.riwayat.unshift({ senin: w.senin, distrik: d.distrik, sa: w.stops.length, selesai: w.stops.length - sisaT, dus: w.dus, selisih: w.selisihSlop, closing: nBaru, dijemput: true });
      kabar.push('🚛 Truk distrik ditinggal di luar POS. Kantor mengirim supir cadangan untuk membawanya pulang' + (sisaT ? ' dan menyelesaikan ' + sisaT + ' sub agent' : '') + '.');
      if (!skt) kabar.push(terbitSp(S, 'meninggalkan truk dan muatan saat dinas.').teks);
      if (!d.aktif) return kabar;
      w = d.minggu;
    }
    /* Senin terlewat tanpa berangkat: distrik minggu ini dibawa supir cadangan */
    if (dow(nLama) === 1 && nLama >= d.mulaiKerja && (!w || w.selesai || w.senin > nLama || (w.senin === nLama && !w.berangkat))) {
      if (w && w.senin === nLama && !w.berangkat) d.minggu = null;
      kabar.push('🚛 Kamu tidak berangkat distrik Senin kemarin. Minggu ini ' + distrikKu(S).ringkas + ' dibawa supir cadangan. Tetap datang ke POS tiap hari kerja agar tidak dihitung mangkir.');
    }
    if (w && w.berangkat && !w.selesai && nBaru - w.senin === 5) kabar.push('⏰ Hari Jumat lewat tapi belum closing. Bawa truk ke POS dan closing secepatnya, terlambat dihitung pelanggaran.');
    /* gaji: tanggal 1 bayar bulan lalu */
    var sl = bayarTunda(S); if (sl) kabar.push(teksSlip(sl));
    return kabar;
  }

  /* ---------- data adegan ---------- */
  function adegan(S) {
    if (!aktif(S) || S.transit || !S.diri || S.diri.posisi === 'kos') return null;
    var d = D(S), w = minggu(S), f = d.fase, an = f ? { jenis: f.jenis, u: Math.max(0, Math.min(1, 1 - f.sisa / f.total)) } : null;
    var kru = [d.kru.sales + ' (Sales)', d.kru.helper + ' (Helper)'];
    if (diPos(S)) return { mode: 'pos', truk: true, unitId: TRUK.id, nama: posKu(S).nama, kru: kru, anim: an, perusahaan: PERUSAHAAN.nama, sub: an ? (an.jenis === 'muat' ? 'Memuat dus ke truk Hino...' : 'Closing: setor nota dan hitung sisa barang...') : (w && !w.selesai ? (w.muat ? (w.berangkat ? 'Truk di POS.' : 'Truk sudah termuat. Siap berangkat.') : 'Muatan minggu ini belum dimuat.') : 'Gudang POS.') };
    if (!w || !bersamaTruk(S)) return null;
    if (w.lok.jenis === 'sa') { var st = stopIni(S); return { mode: 'sa', truk: true, unitId: TRUK.id, nama: st ? st.nama : 'Sub Agent', kru: kru, anim: an, sub: an ? 'Supir menurunkan dus...' : (st && st.status === 'selesai' ? 'Pesanan sudah diturunkan. Lanjut.' : 'Pesanan ' + (st ? st.dus : 0) + ' dus siap diturunkan.') }; }
    if (w.lok.jenis === 'inap') return { mode: 'inap', truk: true, unitId: TRUK.id, nama: namaInap(w.lok.kec) + ' ' + namaKec(w.lok.kab, w.lok.kec), kru: kru, anim: null, sub: 'Truk parkir di penginapan.' };
    return null;
  }
  function fase(S) { var d = S && S.distrib; return d && d.fase ? d.fase : null; }

  g.KK_DISTRIBUTOR = {
    PERUSAHAAN: PERUSAHAAN, TRUK: TRUK, NOMINAL: NOMINAL, POS: POS, HARI_NAMA: HARI_NAMA, SA_BUKA: SA_BUKA, SA_TUTUP: SA_TUTUP, POS_MASUK_AKHIR: POS_MASUK_AKHIR, SENIN_MASUK_AKHIR: SENIN_MASUK_AKHIR,
    siapkan: D, aktif: aktif, pos: posKu, posDari: posDari, posUntukKota: posUntukKota, distrik: distrikKu, minggu: minggu, dinas: dinas, tarif: tarif, gajiPokok: gajiPokok, bisaLamar: bisaLamar, lamar: lamar, resign: resign,
    cekKePos: cekKePos, masukPos: masukPos, titikPos: titikPos, diPos: diPos, bersamaTruk: bersamaTruk, letakTruk: letakTruk, hariKeMinggu: hariKeMinggu, inapHari: inapHari, daftarInap: daftarInap, titikInap: titikInap, namaInap: namaInap, namaKec: namaKec,
    stopSisa: stopSisa, stopIni: stopIni, mulaiMuat: mulaiMuat, selesaiMuat: selesaiMuat, mulaiBongkar: mulaiBongkar, selesaiBongkar: selesaiBongkar, mulaiClosing: mulaiClosing, selesaiClosing: selesaiClosing, muatAwal: muatAwal,
    cekJalan: cekJalan, jalan: jalan, rencanaJalan: rencanaJalan, tiba: tiba, cekTidur: cekTidur, bayarHotel: bayarHotel, HOTEL: HOTEL, nilai: nilai,
    terkunci: terkunci, kunciPulang: kunciPulang, gantiHari: gantiHari, adegan: adegan, fase: fase, spAktif: spAktif, hargaBungkus: hargaBungkus, hariKerja: hariKerja, dow: dow, seninDari: seninDari, namaHari: namaHari, jamTeks: jamTeks, bulanIni: bulanIni, dalamKota: dalamKota
  };
})(window);
