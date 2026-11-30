/* sg_aturan.js — Singapura tahap 3: aturan masuk, pass kerja, larangan Grab.
   Sumber (dicek 30 Nov 2026): MOM (EP/S Pass), Grab SG & MOT (PDVL hanya WN Singapura), situs ICA/pihak ketiga (bebas visa WNI 30 hari).
   Belum terverifikasi → sengaja TIDAK diisi angkanya: denda overstay, HDB, ABSD, COE. */
(function (g) {
  'use strict';
  var HARI_VISA = 30;
  var TIKET_SG = 1800000;   // nilai game: tiket sekali jalan ke Singapura
  var BAN_HARI = 30;        // nilai game: larangan masuk setelah dideportasi

  /* ambang gaji bulanan (S$) — MOM; naik 1 Jan 2027 untuk permohonan baru */
  var AMBANG = {
    ep: { nama: 'Employment Pass (EP)', sekarang: 5600, mulai2027: 6000, lamaHari: 730 },
    sp: { nama: 'S Pass', sekarang: 3300, mulai2027: 3600, lamaHari: 730 },
    wp: { nama: 'Work Permit', sekarang: 0, mulai2027: 0, lamaHari: 730 }
  };
  /* tawaran kerja contoh (gaji S$/bln); tahap 4 menambah pekerjaan nyata */
  var TAWARAN = [
    { id: 'ep1', pass: 'ep', nama: 'Software Engineer (Fintech, Raffles Place)', gaji: 7500 },
    { id: 'ep2', pass: 'ep', nama: 'Staf Pemasaran Junior (Orchard)', gaji: 4800 },
    { id: 'sp1', pass: 'sp', nama: 'Teknisi Lab Medis (Novena)', gaji: 3800 },
    { id: 'sp2', pass: 'sp', nama: 'Asisten Chef Restoran (Chinatown)', gaji: 3100 },
    { id: 'wp1', pass: 'wp', nama: 'Pekerja Konstruksi (Tuas)', gaji: 2200 },
    { id: 'wp2', pass: 'wp', nama: 'Staf Dapur Hawker Centre (Tampines)', gaji: 1900 }
  ];

  function siapkan(S) {
    if (!S) return null;
    if (!S.sg) S.sg = { diSG: false, masuk: -1, batas: -1, banHingga: -1, pass: null };
    g.KK_SG_AKSES = !!S.sg.diSG;
    return S.sg;
  }
  function tglISO(n) { return (g.KK_KAL && g.KK_KAL.tgl) ? g.KK_KAL.tgl(n) : { y: 2026, m: 1, d: 1 }; }
  function ambang(S, jenis) {
    var t = tglISO(S.hari || 0), a = AMBANG[jenis];
    return t.y >= 2027 ? a.mulai2027 : a.sekarang;
  }
  function punyaPaspor(S) { var R = g.KK_REAL && g.KK_REAL.siapkan(S); return !!(R && R.paspor && R.paspor.punya); }
  function rumahDiSG(S) {
    var w = S.rumah && S.rumah.wilayah;
    return !!(w && w.kabId && String(w.kabId).indexOf('sg_') === 0);
  }

  function masuk(S) {
    var sg = siapkan(S);
    if (sg.diSG) return 'Kamu sudah berada di Singapura.';
    if (!punyaPaspor(S)) return 'Wajib punya E-Paspor RI dulu (menu Imigrasi). Tanpa paspor tidak bisa melewati ICA Singapura.';
    if ((S.hari || 0) < sg.banHingga) return '🚫 Kamu dilarang masuk Singapura sampai hari ke-' + sg.banHingga + ' (' + (sg.banHingga - S.hari) + ' hari lagi) karena overstay.';
    var by = g.KK_UANG.bayarPilihan(S, TIKET_SG, 'Tiket pesawat ke Singapura (Changi)', S._metodeBayar || 'bank');
    if (by !== true) return by;
    sg.diSG = true; sg.masuk = S.hari; sg.batas = S.hari + HARI_VISA; sg.pass = null;
    g.KK_SG_AKSES = true;
    if (g.KK_WILAYAH && S.ojek) { S.ojek.lokasi = g.KK_WILAYAH.titikAwal('sg_east', 'sg_changi'); if (S.diri) S.diri.posisi = 'kedai'; }
    return { ok: true, menit: 180, teks: '🇸🇬 Lolos imigrasi Changi! Bebas visa untuk WNI maksimal ' + HARI_VISA + ' hari (sampai hari ke-' + sg.batas + '). Lewat batas = overstay → dideportasi & dilarang masuk. Pemilih wilayah Singapura kini terbuka.' };
  }

  function keluar(S) {
    var sg = siapkan(S);
    if (!sg.diSG) return 'Kamu tidak sedang berada di Singapura.';
    if (sg.sewa) return 'Berhenti sewa dulu sebelum pulang (deposit kembali).';
    if (rumahDiSG(S)) return 'Rumah/basecamp kamu masih di Singapura. Pindahkan domisili ke Indonesia dulu lewat Info Lokasi → Pindah ke Sini.';
    sg.diSG = false; sg.batas = -1; sg.pass = null;
    g.KK_SG_AKSES = false;
    if (S.ojek) S.ojek.lokasi = null;
    return { ok: true, menit: 180, teks: '🛫 Pulang ke Indonesia lewat Changi. Pemilih wilayah Singapura ditutup lagi.' };
  }

  function ajukanPass(S, idTawaran) {
    var sg = siapkan(S);
    var tw = TAWARAN.filter(function (x) { return x.id === idTawaran; })[0];
    if (!tw) return 'Tawaran kerja tidak ditemukan.';
    if (!sg.diSG) return 'Masuk ke Singapura dulu sebelum mengurus pass kerja.';
    if (sg.pass) return 'Kamu sudah memegang ' + AMBANG[sg.pass.jenis].nama + '.';
    var min = ambang(S, tw.pass);
    if (tw.gaji < min) return '❌ Ditolak MOM: gaji S$' + tw.gaji.toLocaleString('id-ID') + ' di bawah minimum ' + AMBANG[tw.pass].nama + ' (S$' + min.toLocaleString('id-ID') + '/bln).';
    var a = AMBANG[tw.pass];
    sg.pass = { jenis: tw.pass, gaji: tw.gaji, kerja: tw.nama, sampai: (S.hari || 0) + a.lamaHari };
    sg.batas = sg.pass.sampai;
    return { ok: true, menit: 120, teks: '✅ ' + a.nama + ' disetujui MOM sebagai ' + tw.nama + ' (S$' + tw.gaji.toLocaleString('id-ID') + '/bln). Berlaku sampai hari ke-' + sg.pass.sampai + '. Gaji masuk ke Dompet SGD tiap awal bulan (pemegang pass asing tidak ikut CPF).' };
  }

  /* dipakai ojek.js: pemegang paspor RI tidak boleh jadi sopir GrabCar di Singapura */
  function larangOjol(S) {
    var sg = S && S.sg;
    if (!sg || !sg.diSG) return null;
    var w = S.ojek && S.ojek.lokasi, kab = (w && w.kabId) || (S.rumah && S.rumah.wilayah && S.rumah.wilayah.kabId) || '';
    if (String(kab).indexOf('sg_') !== 0) return null;
    return 'Di Singapura lisensi sopir (PDVL) hanya untuk Warga Negara Singapura; PR hanya lewat perusahaan limusin. Pemegang paspor RI tidak bisa narik GrabCar. Hanya GrabHitch non-komersial (mobil pribadi) yang diizinkan.';
  }


  /* ---- Tahap 4: sewa tempat tinggal, gaji bulanan, info aturan properti & kendaraan ---- */
  /* Harga sewa = kisaran rata-rata 2026 (HomeJourney): kamar HDB S$1.200–2.000, kondo 1 kamar Orchard S$4.000–6.000. Deposit 2 bulan. */
  var SEWA = [
    { id: 'hdb_murah', nama: 'Kamar HDB (sewa kamar, berbagi)', sgd: 1200 },
    { id: 'hdb_baik', nama: 'Kamar HDB lebih baik (kamar utama)', sgd: 2000 },
    { id: 'kondo1', nama: 'Kondo 1 kamar (Orchard)', sgd: 4000 }
  ];
  var INFO_ATURAN = [
    'Orang asing TIDAK boleh membeli flat HDB (hanya boleh menyewa dengan pass kerja yang berlaku; turis tidak boleh menyewa HDB).',
    'Beli rumah/kondo: pajak tambahan ABSD untuk orang asing 60% dari harga (IRAS).',
    'COE mobil (lelang LTA, 18 Nov 2026): Kategori A S$130.100 · B S$125.600 · motor S$10.489 — belum termasuk harga mobil/motornya.'
  ];
  function sewa(S, id) {
    var sg = siapkan(S), t = SEWA.filter(function (x) { return x.id === id; })[0];
    if (!t) return 'Pilihan sewa tidak ditemukan.';
    if (!sg.diSG) return 'Masuk ke Singapura dulu.';
    if (!sg.pass) return 'Sewa tempat tinggal butuh pass kerja yang berlaku (turis/kunjungan tidak boleh menyewa HDB).';
    if (sg.sewa) return 'Kamu masih menyewa ' + sg.sewa.nama + '. Berhenti dulu.';
    var E = g.KK_EKO; if (!E || !E.bayarSgd) return 'Dompet SGD belum tersedia.';
    var dep = t.sgd * 2, by = E.bayarSgd(S, dep, 'Deposit sewa 2 bulan: ' + t.nama);
    if (by !== true) return by;
    sg.sewa = { id: t.id, nama: t.nama, sgd: t.sgd, sejak: S.hari || 0 };
    return { ok: true, menit: 60, teks: '🏠 Sewa ' + t.nama + ' S$' + t.sgd.toLocaleString('id-ID') + '/bln. Deposit 2 bulan (S$' + dep.toLocaleString('id-ID') + ') dibayar dari Dompet SGD. Sewa dipotong tiap awal bulan.' };
  }
  function berhentiSewa(S) {
    var sg = siapkan(S);
    if (!sg.sewa) return 'Tidak sedang menyewa.';
    var E = g.KK_EKO, dep = sg.sewa.sgd * 2; if (E && E.terimaSgd) E.terimaSgd(S, dep);
    var nama = sg.sewa.nama; sg.sewa = null;
    return { ok: true, menit: 30, teks: 'Sewa ' + nama + ' dihentikan, deposit S$' + dep.toLocaleString('id-ID') + ' kembali ke Dompet SGD.' };
  }
  function bulanan(S, nLama, nBaru, kabar) {
    var sg = S.sg, K = g.KK_KAL, E = g.KK_EKO;
    if (!sg || !sg.diSG || !K || !E) return;
    if (K.tgl(nLama).m === K.tgl(nBaru).m) return;
    if (sg.pass && sg.pass.gaji) { E.terimaSgd(S, sg.pass.gaji); kabar.push('🇸🇬 Gaji S$' + sg.pass.gaji.toLocaleString('id-ID') + ' (' + sg.pass.kerja + ') masuk ke Dompet SGD.'); }
    if (sg.sewa) {
      var by = E.bayarSgd(S, sg.sewa.sgd, 'Sewa bulanan: ' + sg.sewa.nama);
      if (by === true) kabar.push('🏠 Sewa S$' + sg.sewa.sgd.toLocaleString('id-ID') + ' dipotong dari Dompet SGD.');
      else { kabar.push('⚠️ Dompet SGD kurang untuk sewa ' + sg.sewa.nama + ' — sewa diakhiri, deposit hangus.'); sg.sewa = null; }
    }
  }


  /* ---- Tahap 4b: transportasi umum ---- */
  /* Tarif kartu dewasa MRT/LRT = bus trunk (PTC). Tiap baris: batas atas km → S$. Mulai 26 Des 2026: +S$0,12 (≤3,2 km) / +S$0,13 (lebih). */
  var TARIF = [[3.2, 1.28], [4.2, 1.38], [5.2, 1.49], [6.2, 1.59], [7.2, 1.68], [8.2, 1.75], [9.2, 1.82], [10.2, 1.86], [11.2, 1.90], [12.2, 1.94], [13.2, 1.98],
    [14.2, 2.02], [15.2, 2.07], [16.2, 2.11], [17.2, 2.15], [18.2, 2.20], [19.2, 2.24], [20.2, 2.27], [21.2, 2.30], [22.2, 2.33], [23.2, 2.36], [24.2, 2.38],
    [25.2, 2.40], [26.2, 2.42], [27.2, 2.43], [28.2, 2.44], [29.2, 2.45], [30.2, 2.46], [31.2, 2.47], [32.2, 2.48], [33.2, 2.49], [34.2, 2.50], [35.2, 2.51],
    [36.2, 2.52], [37.2, 2.53], [38.2, 2.54], [39.2, 2.55], [40.2, 2.56]];
  function tarifMrt(S, km) {
    var f = 2.57, i;
    for (i = 0; i < TARIF.length; i++) { if (km <= TARIF[i][0]) { f = TARIF[i][1]; break; } }
    var t = tglISO((S && S.hari) || 0);
    if (t.y > 2026 || (t.y === 2026 && (t.m > 12 || (t.m === 12 && t.d >= 26)))) f += (km <= 3.2 ? 0.12 : 0.13);
    return Math.round(f * 100) / 100;
  }
  /* sedang berada di dalam Singapura (lokasi sekarang berkode sg_) */
  function diSingapura(S) {
    if (!S || !S.sg || !S.sg.diSG) return false;
    var l = g.KK_OJEK && g.KK_OJEK.lokasiSekarang ? g.KK_OJEK.lokasiSekarang(S) : null;
    return !!(l && l.kabId && String(l.kabId).indexOf('sg_') === 0);
  }
  /* sedang di Singapura tetapi rumah/basecamp masih di Indonesia → tombol Rumah tidak boleh menyetir 700 km */
  function rumahJauh(S) {
    if (!diSingapura(S)) return null;
    var r = g.KK_OJEK && g.KK_OJEK.lokasiRumah ? g.KK_OJEK.lokasiRumah(S) : null;
    if (r && r.kabId && String(r.kabId).indexOf('sg_') === 0) return null;
    return '🏠 Rumahmu ada di Indonesia, jauh dari Singapura. Untuk pulang pakai Layanan Warga → Imigrasi → Pulang ke Indonesia (atau pindahkan domisili ke Singapura lewat Info Lokasi).';
  }
  function bayarMrt(S, km) {
    var E = g.KK_EKO, tarif = tarifMrt(S, km);
    var by = E.bayarSgd(S, tarif, 'MRT/Bus ' + km.toFixed(1) + ' km');
    return by === true ? tarif : by;
  }

  function deportasi(S, sebab, hariIni) {
    var sg = S.sg;
    sg.diSG = false; sg.pass = null; sg.sewa = null; sg.batas = -1; sg.banHingga = (hariIni != null ? hariIni : (S.hari || 0)) + BAN_HARI;
    g.KK_SG_AKSES = false;
    if (S.rumah) delete S.rumah.wilayah;       // lokasiRumah() memulihkan ke S.kota
    if (S.ojek) { S.ojek.lokasi = null; S.ojek.online = false; }
    return '🚨 DIDEPORTASI dari Singapura (' + sebab + '). Dilarang masuk ' + BAN_HARI + ' hari. Kamu dipulangkan ke kota asal di Indonesia.';
  }

  function gantiHari(S, nLama, nBaru) {
    var sg = siapkan(S), kabar = [];
    if (!sg.diSG) return kabar;
    var sisa = sg.batas - nBaru;
    if (nBaru > sg.batas) { kabar.push(deportasi(S, sg.pass ? 'pass kerja kedaluwarsa' : 'overstay bebas visa ' + HARI_VISA + ' hari', nBaru)); return kabar; }
    bulanan(S, nLama, nBaru, kabar);
    if (sisa <= 5 && sisa >= 0) kabar.push('⚠️ ICA: ' + (sg.pass ? 'pass kerjamu' : 'izin tinggal bebas visamu') + ' habis ' + (sisa === 0 ? 'HARI INI' : sisa + ' hari lagi') + '. Pulang atau urus pass kerja!');
    return kabar;
  }

  g.KK_SG = {
    HARI_VISA: HARI_VISA, TIKET_SG: TIKET_SG, BAN_HARI: BAN_HARI, AMBANG: AMBANG, TAWARAN: TAWARAN,
    siapkan: siapkan, ambang: ambang, masuk: masuk, keluar: keluar, ajukanPass: ajukanPass,
    SEWA: SEWA, INFO_ATURAN: INFO_ATURAN, sewa: sewa, berhentiSewa: berhentiSewa,
    tarifMrt: tarifMrt, diSingapura: diSingapura, rumahJauh: rumahJauh, bayarMrt: bayarMrt,
    larangOjol: larangOjol, gantiHari: gantiHari, deportasi: deportasi
  };
})(typeof window !== 'undefined' ? window : globalThis);
