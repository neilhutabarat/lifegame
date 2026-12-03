/* kerja_kapal.js — Tahap 2 (P284): Karir Nahkoda Kapal Express Aluminium (224 Kursi: Ekonomi 120, VIP 64, VVIP 40),
   Jadwal Berselang-Seling Hari (Ketapang ↔ Pontianak 5,5 jam), Cek Syahbandar (SIB) & BMKG, serta Canvas Denah 224 Kursi Real-Time. */
(function (g) {
  'use strict';

  var SPEK_KAPAL = {
    nama: 'KM. Express Poly Nusantara 02',
    material: 'Marine-Grade Aluminium Alloy',
    panjangM: 36.5,
    lebarM: 7.4,
    mesinSungai: { jumlah: 1, maksKmh: 15, nama: 'Mesin Tunggal Sungai (0–15 km/j)' },
    mesinUtama: { jumlah: 4, v2Kmh: 45, v4Kmh: 63, nama: '4× Marine Diesel HSD' },
    kelas: {
      ekonomi: { nama: 'Ekonomi (Dek Bawah Belakang)', baris: 15, kiri: 4, kanan: 4, total: 120, warnaIsi: '#0284c7', hargaTiket: 260000 },
      vip:     { nama: 'VIP (Dek Bawah Depan)',        baris: 8,  kiri: 4, kanan: 4, total: 64,  warnaIsi: '#0f766e', hargaTiket: 340000 },
      vvip:    { nama: 'VVIP (Dek Atas Depan)',        baris: 5,  kiri: 4, kanan: 4, total: 40,  warnaIsi: '#d97706', hargaTiket: 450000 }
    },
    totalKursi: 224 /* 120 + 64 + 40 */
  };

  var PANGKAT = [
    { minTrip: 0,  nama: 'Nahkoda Junior',  multGaji: 1.0,  ket: 'Kontrak tahun ke-1 · Rute Ketapang ↔ Pontianak' },
    { minTrip: 25, nama: 'Nahkoda Madya',   multGaji: 1.15, ket: 'Pengalaman pesisir mantap · Bonus gaji +15%' },
    { minTrip: 60, nama: 'Kapten Senior',   multGaji: 1.30, ket: 'Buka rute jauh Pontianak ↔ Jakarta · Bonus gaji +30%' },
    { minTrip: 140, nama: 'Master Mariner', multGaji: 1.50, ket: 'Kapten elit samudra · Bonus gaji +50%' }
  ];

  function pangkatDariTrip(nTrip) {
    var cur = PANGKAT[0];
    for (var i = 0; i < PANGKAT.length; i++) {
      if ((nTrip || 0) >= PANGKAT[i].minTrip) cur = PANGKAT[i];
    }
    return cur;
  }

  function siapkan(S) {
    if (!S) return null;
    if (!S.kapalExpress) {
      S.kapalExpress = {
        aktif: false,
        ruteId: 'sukabangun_senghi',
        pelabuhanDi: 'sukabangun', /* Hari 1 mulai dari Ketapang (Sukabangun) -> Pontianak (Senghi), esoknya balik */
        hariMulai: S.hari || 18500,
        totalTrip: 0,
        totalGaji: 0,
        rating: 4.8,
        reputasiLaut: 80,
        hariTripTerakhir: -1,
        standby: null, /* { hari, ruteId, balik, asalId, tujuanId, boardingSelesai, kursi:{ekonomi:[],vip:[],vvip:[]}, jml:{ekonomi,vip,vvip,total}, bagasiKg, sib:null, cuaca:null, estimasi:null } */
        trip: null     /* dipakai Tahap 3 saat berlayar */
      };
    }
    return S.kapalExpress;
  }

  function aktif(S) { return !!(S && S.kapalExpress && S.kapalExpress.aktif); }

  function lamarNahkoda(S) {
    var K = siapkan(S);
    if (K.aktif) return 'Kamu sudah bekerja sebagai Nahkoda ' + SPEK_KAPAL.nama + '.';
    K.aktif = true;
    K.ruteId = 'sukabangun_senghi';
    K.pelabuhanDi = 'sukabangun';
    K.hariMulai = S.hari || 18500;
    K.standby = null;
    K.trip = null;
    return {
      ok: true,
      teks: '⚓ Resmi diterima sebagai ' + pangkatDariTrip(K.totalTrip).nama + ' ' + SPEK_KAPAL.nama + '! Rute tugas awal: Pelabuhan Sukabangun (Ketapang) ↔ Pelabuhan Senghi (Pontianak), gaji per trip Rp1.250.000.'
    };
  }

  function berhentiNahkoda(S) {
    var K = siapkan(S);
    if (!K.aktif) return 'Kamu belum bekerja sebagai Nahkoda.';
    if (K.trip) return 'Selesaikan pelayaran dulu sebelum berhenti.';
    K.aktif = false;
    K.standby = null;
    return { ok: true, teks: '⚓ Kamu resmi mengundurkan diri dari tugas Nahkoda Kapal Express.' };
  }

  function pilihRuteTugas(S, ruteId) {
    var K = siapkan(S), M = g.KK_MARITIM;
    if (!K.aktif) return 'Lamar jadi Nahkoda dulu.';
    if (K.trip) return 'Tidak bisa ganti rute saat sedang berlayar.';
    if (!M || !M.RUTE_LAUT || !M.RUTE_LAUT[ruteId]) return 'Rute tidak ditemukan.';
    var rt = M.RUTE_LAUT[ruteId];
    if ((K.totalTrip || 0) < (rt.syaratTrip || 0)) {
      return '🔒 Rute ' + rt.nama + ' membutuhkan minimal ' + rt.syaratTrip + ' trip (pangkat Kapten Senior). Saat ini baru ' + (K.totalTrip || 0) + ' trip.';
    }
    if (!M.pelabuhanBisaDikunjungi(rt.asal) || !M.pelabuhanBisaDikunjungi(rt.tujuan)) {
      return '🔒 Salah satu pelabuhan pada rute ini belum dipetakan provinsinya.';
    }
    K.ruteId = ruteId;
    K.pelabuhanDi = rt.asal;
    K.standby = null;
    return { ok: true, teks: '🗺️ Rute tugas dipindah ke ' + rt.nama + ' (posisi dermaga: ' + M.PELABUHAN[rt.asal].nama + ').' };
  }

  /* Jadwal berselang-seling hari (1 trip/hari: misal Senin Ketapang->Pontianak, Selasa Pontianak->Ketapang) */
  function infoJadwalHariIni(S) {
    var K = siapkan(S), M = g.KK_MARITIM;
    var rt = (M && M.RUTE_LAUT && M.RUTE_LAUT[K.ruteId]) || null;
    if (!rt) return null;
    var balik = (K.pelabuhanDi === rt.tujuan);
    var asal = M.PELABUHAN[balik ? rt.tujuan : rt.asal];
    var tujuan = M.PELABUHAN[balik ? rt.asal : rt.tujuan];
    var sudahTripHariIni = (K.hariTripTerakhir === (S.hari || 0));
    var pk = pangkatDariTrip(K.totalTrip);
    var gajiTrip = Math.round((rt.gajiPerTrip || 1250000) * pk.multGaji);
    var est = M.estimasiPelayaran(K.ruteId, balik, S.hari || 18500, 2, 13);
    var est4 = M.estimasiPelayaran(K.ruteId, balik, S.hari || 18500, 4, 13);
    var jamBrg = rt.jadwalJam || 480; /* 08.00 WIB */
    var jamTibaMenit = jamBrg + (est ? est.totalMenit : 330);
    function fmtJam(mn) {
      var m2 = ((Math.round(mn) % 1440) + 1440) % 1440;
      return ('0' + Math.floor(m2 / 60)).slice(-2) + ':' + ('0' + (m2 % 60)).slice(-2);
    }
    return {
      rute: rt,
      balik: balik,
      asal: asal,
      tujuan: tujuan,
      sudahTripHariIni: sudahTripHariIni,
      pangkat: pk,
      gajiTrip: gajiTrip,
      jamBerangkatTeks: fmtJam(jamBrg),
      jamTibaEstimasiTeks: fmtJam(jamTibaMenit),
      estimasi2Mesin: est,
      estimasi4Mesin: est4
    };
  }

  /* Generate seat occupancy array secara individual (selalu >80% terisi, real-time 1:1 antara angka & kursi!) */
  function _buatKursiKelas(total, rasioTarget) {
    var jmlIsi = Math.max(Math.ceil(total * 0.81), Math.min(total, Math.round(total * rasioTarget)));
    var arr = [];
    for (var i = 0; i < total; i++) arr.push(i < jmlIsi ? 1 : 0);
    /* Acak posisi kursi kosong secara natural (Fisher-Yates) supaya kursi kosong tersebar realistis */
    for (var j = total - 1; j > 0; j--) {
      var k = Math.floor(Math.random() * (j + 1));
      var tmp = arr[j]; arr[j] = arr[k]; arr[k] = tmp;
    }
    return { arr: arr, isi: jmlIsi };
  }

  function mulaiStandbyBoarding(S) {
    var K = siapkan(S);
    if (!K.aktif) return 'Lamar jadi Nahkoda dulu.';
    if (K.trip) return 'Kapal sedang berlayar.';
    var jd = infoJadwalHariIni(S);
    if (!jd) return 'Jadwal rute tidak tersedia.';
    if (jd.sudahTripHariIni) {
      return '📅 Jadwal trip hari ini sudah selesai! Besok pagi pukul ' + jd.jamBerangkatTeks + ' WIB giliran berangkat balik dari ' + jd.asal.nama + ' → ' + jd.tujuan.nama + '.';
    }
    /* Selalu di atas 80% penumpang (82% - 97%) per kelas */
    var rEko = 0.82 + Math.random() * 0.15;
    var rVip = 0.81 + Math.random() * 0.17;
    var rVvip = 0.82 + Math.random() * 0.18;
    var kEko = _buatKursiKelas(SPEK_KAPAL.kelas.ekonomi.total, rEko);
    var kVip = _buatKursiKelas(SPEK_KAPAL.kelas.vip.total, rVip);
    var kVvip = _buatKursiKelas(SPEK_KAPAL.kelas.vvip.total, rVvip);
    var totPnp = kEko.isi + kVip.isi + kVvip.isi;
    var persen = Math.round((totPnp / SPEK_KAPAL.totalKursi) * 100);
    var bagasiKg = Math.round(totPnp * (11 + Math.random() * 6));

    K.standby = {
      hari: S.hari || 18500,
      ruteId: K.ruteId,
      balik: jd.balik,
      asalId: jd.asal.id,
      tujuanId: jd.tujuan.id,
      kursi: { ekonomi: kEko.arr, vip: kVip.arr, vvip: kVvip.arr },
      jml: { ekonomi: kEko.isi, vip: kVip.isi, vvip: kVvip.isi, total: totPnp, persen: persen },
      bagasiKg: bagasiKg,
      sib: null,
      cuaca: jd.estimasi2Mesin ? jd.estimasi2Mesin.cuaca : null,
      estimasi: jd.estimasi2Mesin || null,
      siapBerlayar: false
    };
    return {
      ok: true,
      teks: '🎫 Boarding dibuka di ' + jd.asal.nama + '! Terisi ' + totPnp + '/224 kursi (' + persen + '%): Ekonomi ' + kEko.isi + '/120, VIP ' + kVip.isi + '/64, VVIP ' + kVvip.isi + '/40. Lanjut urus Syahbandar (SIB)!'
    };
  }

  function urusSyahbandar(S) {
    var K = siapkan(S);
    if (!K.aktif || !K.standby) return 'Buka boarding & standby di pelabuhan dulu.';
    var st = K.standby;
    var M = g.KK_MARITIM;
    var cw = M ? M.kondisiLautHari(S.hari || 18500, st.ruteId) : { gelombangM: 0.9, anginKmh: 14, statusBmkg: 'AMAN', bolehBerlayar: true };
    st.cuaca = cw;
    var noSib = 'SIB-' + String((S.hari || 18500) % 10000) + '-' + (st.asalId.slice(0, 3).toUpperCase());
    if (!cw.bolehBerlayar) {
      st.sib = { nomor: noSib, terbit: false, ditunda: true, alasan: 'Gelombang ekstrem ' + cw.gelombangM + 'm! Syahbandar menunda keberangkatan demi keselamatan.' };
      st.siapBerlayar = false;
      return {
        ok: true,
        ditunda: true,
        teks: '⚠️ SYAHBANDAR MENUNDA KEBERANGKATAN! Gelombang BMKG ' + cw.gelombangM + 'm (' + cw.statusBmkg + '). Tunggu cuaca membaik besok atau cek ulang.'
      };
    }
    var batasAman = cw.gelombangM >= 1.8 ? 45 : 63;
    st.sib = {
      nomor: noSib,
      terbit: true,
      ditunda: false,
      batasAmanKmh: batasAman,
      catatan: cw.gelombangM >= 1.5
        ? 'Gelombang sedang (' + cw.gelombangM + 'm) — wajib jaga kecepatan aman maks ' + batasAman + ' km/j & waspada mabuk laut.'
        : 'Perairan kondusif (' + cw.gelombangM + 'm) — semua mesin (hingga 63 km/j di laut lepas) diizinkan.'
    };
    st.siapBerlayar = true;
    return {
      ok: true,
      teks: '✅ Surat Izin Berlayar (' + noSib + ') TERBIT! BMKG: ' + cw.statusBmkg + ' (gelombang ' + cw.gelombangM + 'm, angin ' + cw.anginKmh + ' km/j dari ' + cw.anginDari + '). Kapal siap lepas tali!'
    };
  }

  function gantiHari(S, nLama, nBaru) {
    var kabar = [];
    if (!S || !S.kapalExpress || !S.kapalExpress.aktif) return kabar;
    var K = S.kapalExpress;
    if (K.standby && K.standby.hari !== nBaru) K.standby = null;
    var jd = infoJadwalHariIni(S);
    if (jd) {
      kabar.push('⚓ Jadwal Nahkoda Express hari ini (' + jd.jamBerangkatTeks + ' WIB): ' + jd.asal.nama + ' → ' + jd.tujuan.nama + ' (Est. ' + (jd.estimasi2Mesin ? jd.estimasi2Mesin.jamTeks : '5j 30m') + ', BMKG: ' + (jd.estimasi2Mesin ? jd.estimasi2Mesin.cuaca.statusBmkg : 'Aman') + ').');
    }
    return kabar;
  }

  /* ==========================================================================
     TAHAP 3 (P285): ENGINE BERLAYAR REAL-TIME (Mesin Sungai 0-15 Slider, 4 Mesin Utama,
     Suhu/Solar HSD, Kemudi Tap Kiri/Kanan 1-5, Radar Gosong/Kapal Lain & Auto-Sandar)
     ========================================================================== */
  function mulaiBerlayar(S) {
    var K = siapkan(S), M = g.KK_MARITIM;
    if (!K.aktif) return 'Lamar jadi Nahkoda dulu.';
    if (K.trip) return 'Kapal sudah sedang berlayar.';
    if (!K.standby || !K.standby.siapBerlayar) return 'Selesaikan Boarding & urus Surat Izin Berlayar (SIB) di Syahbandar dulu.';
    var st = K.standby;
    var det = M.detailJarakRute(st.ruteId, st.balik);
    if (!det || !det.segmen.length) return 'Data rute laut tidak tersedia.';
    var cw = st.cuaca || M.kondisiLautHari(S.hari || 18500, st.ruteId);
    var jd = infoJadwalHariIni(S);
    var wp0 = det.waypoints[0];
    K.trip = {
      status: 'berlayar', /* berlayar | sandar */
      ruteId: st.ruteId,
      balik: st.balik,
      asalId: det.asal.id,
      tujuanId: det.tujuan.id,
      asalNama: det.asal.nama,
      tujuanNama: det.tujuan.nama,
      asalKota: det.asal.kota,
      tujuanKota: det.tujuan.kota,
      tujuanKabId: det.tujuan.kabId,
      gajiTrip: jd ? jd.gajiTrip : 1250000,
      durasiTargetMenit: Math.round((det.rute.durasiTargetJam || 5.5) * 60),
      penumpang: st.jml.total,
      bagasiKg: st.bagasiKg,
      cuaca: cw,
      batasAmanKmh: (st.sib && st.sib.batasAmanKmh) || 63,
      waypoints: det.waypoints,
      segmen: det.segmen,
      gosong: (det.rute.gosongDangkal || []).map(function (gs) { return Object.assign({}, gs, { kena: false }); }),
      totalKm: det.totalKm,
      kmSelesai: 0,
      idxSeg: 0,
      kmDiSeg: 0,
      zona: det.segmen[0].zona || 'sungai',
      lat: wp0.lat,
      lon: wp0.lon,
      heading: det.segmen[0].bearing || 0,
      offsetPantaiKm: 7.0, /* 5-10 km dr pantai */
      /* Kontrol Mesin & Kemudi */
      mesinSungaiKmh: 10.0, /* 1 mesin tunggal sungai: slider 0 - 15 km/j */
      mesinUtama: 0,        /* 0..4 mesin utama (hanya boleh di laut lepas!) */
      kemudi: 0,            /* -5 (kiri maks) .. 0 (lurus) .. +5 (kanan maks) */
      sorot: false,
      mult: 4,              /* 1x, 4x, 10x percepatan waktu */
      /* Telemetri Real-Time */
      sog: 10.0,
      suhuC: 68,
      overheat: false,
      solarL: 2400,
      solarMaks: 2400,
      menitJalan: 0,
      dendaTotal: 0,
      insiden: 0,
      polairudCd: 0,
      klaksonCd: 0,
      kapalLain: null, /* { nama, jarakKm, jalurOffset, jenis } */
      radarPeringatan: '',
      laporan: null
    };
    K.standby = null;
    return {
      ok: true,
      teks: '⚓ Tali dilepas dari ' + det.asal.nama + '! Kamu sedang di alur ' + det.asal.sungai + ' — gunakan slider Mesin Sungai (0–15 km/j) dulu sampai keluar ke laut lepas.'
    };
  }

  function aturGasSungai(S, kmh) {
    var tr = S && S.kapalExpress && S.kapalExpress.trip;
    if (!tr) return false;
    tr.mesinSungaiKmh = Math.max(0, Math.min(15, Math.round((+kmh || 0) * 2) / 2));
    return true;
  }

  function aturMesinUtama(S, jml) {
    var tr = S && S.kapalExpress && S.kapalExpress.trip;
    if (!tr) return false;
    var n = Math.max(0, Math.min(4, parseInt(jml, 10) || 0));
    if (tr.overheat && n > 2) return '🔥 Mesin sedang OVERHEAT (' + Math.round(tr.suhuC) + '°C)! Tunggu dingin di bawah 85°C sebelum nyalakan 3–4 mesin.';
    tr.mesinUtama = n;
    if (n > 0 && tr.zona === 'sungai') {
      return { ok: true, teks: '⚠️ PERINGATAN! Menyalakan ' + n + ' mesin utama di alur sungai menimbulkan ombak besar merusak rumah tepi sungai (rawan denda Polairud)!' };
    }
    return { ok: true, teks: n === 0 ? '⚙️ Semua mesin utama dimatikan (mode Mesin Sungai).' : '🔥 ' + n + ' Mesin Utama AKTIF (target ' + (g.KK_MARITIM.KECEPATAN_MESIN.utama[n] || 45) + ' km/j di laut lepas).' };
  }

  function aturKemudi(S, lvl) {
    var tr = S && S.kapalExpress && S.kapalExpress.trip;
    if (!tr) return false;
    tr.kemudi = Math.max(-5, Math.min(5, parseInt(lvl, 10) || 0));
    return true;
  }

  function toggleSorot(S) {
    var tr = S && S.kapalExpress && S.kapalExpress.trip;
    if (!tr) return false;
    tr.sorot = !tr.sorot;
    return { ok: true, teks: tr.sorot ? '🔦 Lampu sorot haluan DINYALAKAN (jarak pandang malam/kabut meningkat).' : '🔦 Lampu sorot haluan dimatikan.' };
  }

  function aturCepat(S, mult) {
    var tr = S && S.kapalExpress && S.kapalExpress.trip;
    if (!tr) return false;
    tr.mult = mult === 10 ? 10 : mult === 4 ? 4 : 1;
    return true;
  }

  function bunyikanKlakson(S) {
    var tr = S && S.kapalExpress && S.kapalExpress.trip;
    if (!tr) return false;
    tr.klaksonCd = 6;
    if (tr.kapalLain) {
      var nmK = tr.kapalLain.nama;
      tr.kapalLain = null;
      return { ok: true, teks: '📣 HOOONK! ' + nmK + ' mendengar klakson kapalmu dan langsung menyingkir memberi jalur aman.' };
    }
    return { ok: true, teks: '📣 HOOONK! Klakson kapal berbunyi nyaring menandai jalur pelayaran.' };
  }

  function langkahBerlayar(S, dMenitRaw) {
    var kabar = [];
    if (!S || !S.kapalExpress || !S.kapalExpress.trip) return kabar;
    var K = S.kapalExpress, tr = K.trip, M = g.KK_MARITIM;
    if (tr.laporan) return kabar;
    var dMenit = Math.max(0.01, (dMenitRaw || 0) * (tr.mult || 4));
    var dJam = dMenit / 60;
    tr.menitJalan += dMenit;
    if (tr.polairudCd > 0) tr.polairudCd = Math.max(0, tr.polairudCd - dMenit);
    if (tr.klaksonCd > 0) tr.klaksonCd = Math.max(0, tr.klaksonCd - dMenit);

    /* 1. Tentukan segmen & zona aktif (sungai / laut) */
    var sg = tr.segmen[tr.idxSeg] || tr.segmen[tr.segmen.length - 1];
    var zonaBaru = sg ? sg.zona : 'laut';
    if (zonaBaru !== tr.zona) {
      tr.zona = zonaBaru;
      if (zonaBaru === 'laut') {
        kabar.push('🌊 Keluar muara menuju LAUT LEPAS! Sekarang aman menyalakan 2–4 Mesin Utama (45–63 km/j).');
      } else {
        kabar.push('🏞️ Memasuki ALUR SUNGAI! Matikan mesin utama dan gunakan Mesin Sungai (0–15 km/j) agar ombak tidak merusak rumah warga.');
      }
    }

    /* 2. Denda Polairud jika nekat nyalakan mesin utama di dalam sungai! */
    if (tr.zona === 'sungai' && tr.mesinUtama > 0 && tr.polairudCd <= 0) {
      tr.polairudCd = 18;
      tr.dendaTotal += 350000;
      tr.insiden += 1;
      K.reputasiLaut = Math.max(10, (K.reputasiLaut || 80) - 6);
      kabar.push('🚔 POLAIRUD! Ombak mesin utamamu menghantam lanting rumah warga tepi sungai! Denda Rp350.000 & reputasi -6.');
    }

    /* 3. Hitung kecepatan mesin, fisika SOG, suhu mesin & konsumsi solar HSD */
    var vMesin = tr.mesinUtama > 0 ? (M.KECEPATAN_MESIN.utama[tr.mesinUtama] || 45) : tr.mesinSungaiKmh;
    if (tr.solarL <= 0) { vMesin = 6; tr.mesinUtama = 0; }
    var sog = M.hitungKecepatanEfektif(vMesin, sg ? sg.bearing : tr.heading, tr.zona, tr.cuaca);
    /* Faktor kemudi belok mengurangi sedikit laju lurus & menggeser jarak dari garis pantai */
    if (tr.kemudi !== 0) {
      sog = Math.max(2, Math.round(sog * (1 - Math.abs(tr.kemudi) * 0.02) * 10) / 10);
      tr.offsetPantaiKm = Math.max(1.2, Math.min(22.0, Math.round((tr.offsetPantaiKm - tr.kemudi * 0.55 * dJam * 12) * 10) / 10));
    }
    tr.sog = sog;

    /* Suhu mesin: 4 mesin memanaskan cepat, 2 mesin stabil ~78°C, 0-1 mesin mendinginkan */
    var targetSuhu = tr.mesinUtama === 4 ? 112 : tr.mesinUtama === 3 ? 96 : tr.mesinUtama === 2 ? 79 : tr.mesinUtama === 1 ? 72 : 66;
    tr.suhuC += (targetSuhu - tr.suhuC) * Math.min(1, dJam * (tr.mesinUtama >= 3 ? 1.8 : 2.6));
    if (tr.suhuC >= 103 && tr.mesinUtama >= 3) {
      tr.overheat = true;
      tr.mesinUtama = 2;
      kabar.push('🔥 MESIN OVERHEAT (103°C)! Sistem proteksi otomatis menurunkan ke 2 Mesin Utama agar mesin mendingin.');
    } else if (tr.overheat && tr.suhuC < 84) {
      tr.overheat = false;
      kabar.push('❄️ Suhu mesin sudah dingin normal (<84°C). Semua 4 mesin siap digunakan kembali.');
    }

    /* Solar HSD (liter/jam) */
    var konsLJam = tr.mesinUtama === 4 ? 390 : tr.mesinUtama === 3 ? 265 : tr.mesinUtama === 2 ? 165 : tr.mesinUtama === 1 ? 85 : (tr.mesinSungaiKmh > 0 ? 18 : 2);
    tr.solarL = Math.max(0, Math.round((tr.solarL - konsLJam * dJam) * 10) / 10);

    /* 4. Cek Bahaya Dangkal (Dekat Pantai <2.2km atau Gosong di Radar + Pasang Surut!) */
    var surutExtra = (tr.cuaca && tr.cuaca.pasangMuara < -0.25) ? 0.9 : 0;
    tr.radarPeringatan = '';
    if (tr.zona === 'laut' && tr.offsetPantaiKm < 2.4 + surutExtra) {
      tr.radarPeringatan = '⚠️ TERLALU DEKAT PANTAI (' + tr.offsetPantaiKm.toFixed(1) + ' km)! Tap Kiri untuk menjauh ke laut!';
      if (tr.offsetPantaiKm < 1.6) {
        tr.sog = Math.min(tr.sog, 10);
        tr.offsetPantaiKm = 2.6;
        tr.insiden += 1;
        K.rating = Math.max(2.5, Math.round((K.rating - 0.15) * 10) / 10);
        kabar.push('🪨 KANDAS SEBENTAR di perairan dangkal tepi pantai! Mesin mundur & menjauh ke jalur aman.');
      }
    }
    /* Cek gosong dangkal terdekat di sepanjang rute */
    for (var gi = 0; gi < tr.gosong.length; gi++) {
      var gs = tr.gosong[gi];
      var dGs = M.jarakKm(tr.lat, tr.lon, gs.lat, gs.lon);
      var rBahaya = gs.rKm + surutExtra;
      if (dGs < rBahaya + 4.5 && !gs.kena) {
        tr.radarPeringatan = '📡 RADAR: ' + gs.nama + ' (' + dGs.toFixed(1) + ' km)! Tap Kiri/Kanan untuk menghindar!';
      }
      if (dGs < rBahaya && !gs.kena && Math.abs(tr.offsetPantaiKm - 7.0) < 1.6) {
        gs.kena = true;
        tr.insiden += 1;
        tr.menitJalan += 12;
        K.rating = Math.max(2.5, Math.round((K.rating - 0.2) * 10) / 10);
        kabar.push('⚠️ SANGKUT di ' + gs.nama + '! Kehilangan 12 menit untuk olah gerak bebas dari gosong dangkal.');
      }
    }

    /* 5. Lalu Lintas Kapal Lain / Tongkang di Radar */
    if (!tr.kapalLain && Math.random() < 0.018 * Math.min(3, dMenit)) {
      var listKL = tr.zona === 'sungai'
        ? ['Tugboat Tongkang Sawit', 'Kelotok Warga', 'Kapal Motor Sungai']
        : ['Kapal Nelayan Pesisir', 'Tongkang Batubara', 'Kapal Kargo Lintas'];
      tr.kapalLain = {
        nama: listKL[Math.floor(Math.random() * listKL.length)],
        jarakKm: 3.5,
        sisi: Math.random() < 0.5 ? 'kiri' : 'kanan'
      };
      kabar.push('📡 RADAR: ' + tr.kapalLain.nama + ' terdeteksi 3,5 km di depan! Bunyikan Klakson atau belok kemudi.');
    } else if (tr.kapalLain) {
      tr.kapalLain.jarakKm -= sog * dJam;
      tr.radarPeringatan = '🚢 ' + tr.kapalLain.nama + ' (' + Math.max(0.1, tr.kapalLain.jarakKm).toFixed(1) + ' km) — Bunyikan Klakson!';
      if (tr.kapalLain.jarakKm <= 0.2) {
        var nmTab = tr.kapalLain.nama;
        tr.kapalLain = null;
        if (Math.abs(tr.kemudi) >= 2) {
          kabar.push('✅ Manuver kemudi berhasil menghindari ' + nmTab + ' dengan mulus!');
        } else {
          tr.insiden += 1;
          tr.dendaTotal += 200000;
          K.rating = Math.max(2.5, Math.round((K.rating - 0.15) * 10) / 10);
          kabar.push('💥 Nyaris menyerempet ' + nmTab + '! Penumpang kaget, denda navigasi Rp200.000.');
        }
      }
    }

    /* 6. Gerakkan posisi kapal sepanjang segmen GPS */
    var dKm = sog * dJam;
    tr.kmSelesai = Math.min(tr.totalKm, tr.kmSelesai + dKm);
    tr.kmDiSeg += dKm;
    while (tr.idxSeg < tr.segmen.length - 1 && tr.kmDiSeg >= tr.segmen[tr.idxSeg].km) {
      tr.kmDiSeg -= tr.segmen[tr.idxSeg].km;
      tr.idxSeg++;
    }
    var sgNow = tr.segmen[tr.idxSeg];
    if (sgNow) {
      var fr = Math.max(0, Math.min(1, tr.kmDiSeg / Math.max(0.1, sgNow.km)));
      /* Geser koordinat bujur sedikit sesuai offsetPantaiKm agar terlihat nyata saat pemain menjauh ke tengah laut di Peta Vektor! */
      var geserLon = (7.0 - tr.offsetPantaiKm) * 0.009;
      tr.lat = sgNow.dari.lat + (sgNow.ke.lat - sgNow.dari.lat) * fr;
      tr.lon = sgNow.dari.lon + (sgNow.ke.lon - sgNow.dari.lon) * fr + (tr.zona === 'laut' ? geserLon : 0);
      tr.heading = sgNow.bearing;
    }

    /* 7. Auto-Sandar Pelabuhan Tujuan! */
    if (tr.kmSelesai >= tr.totalKm - 0.4) {
      tr.status = 'sandar';
      tr.kmSelesai = tr.totalKm;
      tr.mesinUtama = 0;
      tr.mesinSungaiKmh = 0;
      tr.sog = 0;
      var tepatWaktu = tr.menitJalan <= tr.durasiTargetMenit + 25;
      var bonus = (tepatWaktu && tr.insiden === 0) ? 200000 : 0;
      var bersih = Math.max(250000, tr.gajiTrip + bonus - tr.dendaTotal);
      if (S.uang) S.uang.bank = (S.uang.bank || 0) + bersih;
      K.totalTrip = (K.totalTrip || 0) + 1;
      K.totalGaji = (K.totalGaji || 0) + bersih;
      K.hariTripTerakhir = S.hari || 18500;
      K.pelabuhanDi = tr.tujuanId; /* Besok giliran balik dari pelabuhan tujuan! */
      if (tepatWaktu && tr.insiden === 0) K.rating = Math.min(5.0, Math.round((K.rating + 0.05) * 100) / 100);
      tr.laporan = {
        asalNama: tr.asalNama,
        tujuanNama: tr.tujuanNama,
        tujuanKota: tr.tujuanKota,
        penumpang: tr.penumpang,
        totalKm: tr.totalKm,
        durasiMenit: Math.round(tr.menitJalan),
        tepatWaktu: tepatWaktu,
        gajiTrip: tr.gajiTrip,
        bonus: bonus,
        denda: tr.dendaTotal,
        bersih: bersih,
        insiden: tr.insiden,
        solarTerpakai: Math.round(tr.solarMaks - tr.solarL)
      };
      kabar.push('⚓ AUTO-SANDAR SEMPURNA di ' + tr.tujuanNama + '! Gaji bersih Rp' + bersih.toLocaleString('id-ID') + ' masuk rekening.');
    }
    return kabar;
  }

  function tutupLaporanTrip(S) {
    if (!S || !S.kapalExpress || !S.kapalExpress.trip) return false;
    S.kapalExpress.trip = null;
    return true;
  }

  /* ==========================================================================
     CANVAS DENAH KAPAL EXPRESS REAL-TIME (224 KURSI: EKONOMI 120, VIP 64, VVIP 40)
     ========================================================================== */
  function _rr(ctx, x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.2; ctx.stroke(); }
  }

  function _gambarBlokKursi(ctx, x0, y0, lebarDek, panjangBlok, baris, arrKursi, warnaIsi, labelKelas) {
    /* Orientasi horizontal: kiri = buritan, kanan = haluan (agar panjang kapal 15+8 baris proporsional di layar HP!) */
    var stepX = panjangBlok / baris;
    var padY = 5;
    var lorongH = 14;
    var sisiH = (lebarDek - padY * 2 - lorongH) / 2;
    var kursiH = (sisiH - 3) / 4;
    var kursiW = Math.max(4, stepX - 2.6);

    /* Jendela rounded gelap sepanjang lambung atas & bawah tepat sejajar tiap baris! */
    for (var b = 0; b < baris; b++) {
      var bx = x0 + b * stepX;
      _rr(ctx, bx + 1.2, y0 - 3.5, Math.max(3, stepX - 2.4), 3.2, 1.2, '#0f172a');
      _rr(ctx, bx + 1.2, y0 + lebarDek + 0.3, Math.max(3, stepX - 2.4), 3.2, 1.2, '#0f172a');

      /* 4 kursi sisi kiri (atas di denah) + 4 kursi sisi kanan (bawah di denah) */
      for (var k = 0; k < 4; k++) {
        var idxL = b * 8 + k;
        var idxR = b * 8 + 4 + k;
        var isiL = arrKursi ? !!arrKursi[idxL] : false;
        var isiR = arrKursi ? !!arrKursi[idxR] : false;
        var yL = y0 + padY + k * (kursiH + 0.9);
        var yR = y0 + padY + sisiH + lorongH + k * (kursiH + 0.9);
        _rr(ctx, bx + 1.1, yL, kursiW, kursiH, 1.2, isiL ? warnaIsi : '#cbd5e1');
        _rr(ctx, bx + 1.1, yR, kursiW, kursiH, 1.2, isiR ? warnaIsi : '#cbd5e1');
      }
    }
    /* Lorong tengah + label kelas */
    ctx.fillStyle = 'rgba(241,245,249,0.85)';
    ctx.fillRect(x0, y0 + padY + sisiH + 1, panjangBlok, lorongH - 2);
    ctx.font = '800 8.5px system-ui, sans-serif';
    ctx.fillStyle = '#334155';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(labelKelas, x0 + panjangBlok / 2, y0 + lebarDek / 2);
  }

  function gambarDenahKapal(canvas, S) {
    if (!canvas || !canvas.getContext) return false;
    var K = siapkan(S), st = K && K.standby;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = Math.max(320, canvas.clientWidth || 360);
    var H = Math.max(255, canvas.clientHeight || 265);
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    /* Latar air pelabuhan lembut */
    var grA = ctx.createLinearGradient(0, 0, 0, H);
    grA.addColorStop(0, '#dbeafe'); grA.addColorStop(1, '#bfdbfe');
    ctx.fillStyle = grA; ctx.fillRect(0, 0, W, H);

    var padX = 14, hullW = W - padX * 2, dekH = 88;
    var yBawah = 28;
    var yAtas = 146;

    /* Helper menggambar bentuk lambung kapal aluminium (buritan rata kiri, haluan runcing kanan) */
    function gambarLambung(x, y, w, h, judul) {
      ctx.font = '800 10px system-ui, sans-serif'; ctx.fillStyle = '#0f172a'; ctx.textAlign = 'left';
      ctx.fillText(judul, x, y - 9);
      ctx.beginPath();
      ctx.moveTo(x + 6, y);
      ctx.lineTo(x + w - 42, y);
      ctx.quadraticCurveTo(x + w - 8, y + h * 0.12, x + w, y + h / 2);
      ctx.quadraticCurveTo(x + w - 8, y + h * 0.88, x + w - 42, y + h);
      ctx.lineTo(x + 6, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - 6);
      ctx.lineTo(x, y + 6);
      ctx.quadraticCurveTo(x, y, x + 6, y);
      ctx.closePath();
      ctx.fillStyle = '#f8fafc'; ctx.fill();
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 2; ctx.stroke();
    }

    /* ==================== DEK BAWAH: Ruang Mesin | Toilet L/R | Ekonomi 15 Baris | VIP 8 Baris ==================== */
    var jEko = st ? st.jml.ekonomi : 0, jVip = st ? st.jml.vip : 0, jVvip = st ? st.jml.vvip : 0;
    gambarLambung(padX, yBawah, hullW, dekH, 'DEK BAWAH · Mesin + Toilet + Ekonomi (' + jEko + '/120) + VIP (' + jVip + '/64)');

    var xEng = padX + 4, wEng = hullW * 0.13;
    var xWc = xEng + wEng + 2, wWc = hullW * 0.08;
    var xEko = xWc + wWc + 3, wEko = hullW * 0.43;
    var xVip = xEko + wEko + 4, wVip = hullW * 0.23;

    /* Ruang Mesin (4 mesin utama + 1 mesin tunggal sungai) */
    _rr(ctx, xEng, yBawah + 5, wEng, dekH - 10, 4, '#334155', '#1e293b');
    ctx.fillStyle = '#94a3b8';
    for (var em = 0; em < 4; em++) ctx.fillRect(xEng + 5, yBawah + 12 + em * 13, wEng - 10, 8);
    ctx.fillStyle = '#38bdf8'; ctx.fillRect(xEng + 7, yBawah + dekH - 18, wEng - 14, 7); /* 1 mesin sungai */
    ctx.font = '700 7px system-ui, sans-serif'; ctx.fillStyle = '#f8fafc'; ctx.textAlign = 'center';
    ctx.fillText('MESIN', xEng + wEng / 2, yBawah + dekH / 2);

    /* Toilet Kiri & Toilet Kanan tepat di belakang kursi terakhir Ekonomi */
    _rr(ctx, xWc, yBawah + 6, wWc, 26, 3, '#e0f2fe', '#0284c7');
    _rr(ctx, xWc, yBawah + dekH - 32, wWc, 26, 3, '#fce7f3', '#db2777');
    ctx.font = '800 7px system-ui, sans-serif'; ctx.fillStyle = '#0369a1';
    ctx.fillText('WC', xWc + wWc / 2, yBawah + 19);
    ctx.fillStyle = '#be185d';
    ctx.fillText('WC', xWc + wWc / 2, yBawah + dekH - 19);

    /* 15 Baris Ekonomi (120 kursi) & 8 Baris VIP (64 kursi) */
    _gambarBlokKursi(ctx, xEko, yBawah + 2, dekH - 4, wEko, 15, st && st.kursi.ekonomi, SPEK_KAPAL.kelas.ekonomi.warnaIsi, 'EKONOMI 15×8');
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(xVip - 2, yBawah + 4); ctx.lineTo(xVip - 2, yBawah + dekH - 4); ctx.stroke();
    _gambarBlokKursi(ctx, xVip, yBawah + 2, dekH - 4, wVip, 8, st && st.kursi.vip, SPEK_KAPAL.kelas.vip.warnaIsi, 'VIP 8×8');

    /* ==================== DEK ATAS: Knalpot | Bagasi Terbuka Berpagar | VVIP 5 Baris | Pintu 2 Lapis | Kemudi ==================== */
    gambarLambung(padX, yAtas, hullW, dekH, 'DEK ATAS · Knalpot + Bagasi Terbuka + VVIP (' + jVvip + '/40) + Kemudi');

    /* Cerobong Knalpot tepat di atas Ruang Mesin */
    _rr(ctx, xEng + 4, yAtas + 14, wEng - 8, 22, 4, '#475569', '#0f172a');
    _rr(ctx, xEng + 4, yAtas + dekH - 36, wEng - 8, 22, 4, '#475569', '#0f172a');
    ctx.font = '700 6.5px system-ui, sans-serif'; ctx.fillStyle = '#f8fafc'; ctx.textAlign = 'center';
    ctx.fillText('KNLP', xEng + wEng / 2, yAtas + 25);
    ctx.fillText('KNLP', xEng + wEng / 2, yAtas + dekH - 25);

    /* Dek Bagasi Terbuka Berpagar (tepat di atas dek Ekonomi + toilet) */
    var xBag = xWc, wBag = wWc + wEko + 3;
    _rr(ctx, xBag, yAtas + 5, wBag, dekH - 10, 4, '#e2e8f0', '#64748b');
    ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.6;
    ctx.strokeRect(xBag + 2, yAtas + 7, wBag - 4, dekH - 14);
    ctx.restore();
    /* Tumpukan bagasi penumpang di dek terbuka (muncul saat boarding) */
    if (st && st.bagasiKg > 0) {
      var nBox = Math.min(18, Math.max(4, Math.floor(st.bagasiKg / 180)));
      for (var bx = 0; bx < nBox; bx++) {
        var cxB = xBag + 10 + (bx % 6) * ((wBag - 24) / 6);
        var cyB = yAtas + 14 + Math.floor(bx / 6) * 20;
        _rr(ctx, cxB, cyB, 13, 12, 2, ['#b45309', '#0369a1', '#475569', '#0f766e'][bx % 4], '#1e293b');
      }
    }
    ctx.font = '800 8px system-ui, sans-serif'; ctx.fillStyle = '#334155'; ctx.textAlign = 'center';
    ctx.fillText('DEK BAGASI TERBUKA (BERPAGAR)' + (st ? ' · ' + st.bagasiKg + ' kg' : ''), xBag + wBag / 2, yAtas + dekH - 12);

    /* Kabin VVIP 5 Baris (40 kursi, tepat di atas dek VIP) */
    var xVvip = xVip, wVvip = wVip * 0.68;
    _gambarBlokKursi(ctx, xVvip, yAtas + 2, dekH - 4, wVvip, 5, st && st.kursi.vvip, SPEK_KAPAL.kelas.vvip.warnaIsi, 'VVIP 5×8');

    /* Pintu 2 Lapis (Pintu Besi + Pintu Kayu) menuju Ruang Kemudi! */
    var xPintu = xVvip + wVvip + 2;
    ctx.fillStyle = '#475569'; ctx.fillRect(xPintu, yAtas + 8, 3, dekH - 16);      /* Lapis 1: Pintu Besi */
    ctx.fillStyle = '#92400e'; ctx.fillRect(xPintu + 3.5, yAtas + 8, 3, dekH - 16); /* Lapis 2: Pintu Kayu */

    /* Ruang Kemudi (Wheelhouse) paling depan */
    var xKem = xPintu + 8, wKem = Math.max(24, (padX + hullW - 10) - xKem);
    _rr(ctx, xKem, yAtas + 14, wKem - 4, dekH - 28, 6, '#1e293b', '#0f172a');
    ctx.font = '800 7.5px system-ui, sans-serif'; ctx.fillStyle = '#38bdf8'; ctx.textAlign = 'center';
    ctx.fillText('KEMUDI', xKem + (wKem - 4) / 2, yAtas + dekH / 2 - 4);
    ctx.fillStyle = '#fde047'; ctx.font = '700 6.5px system-ui, sans-serif';
    ctx.fillText('2-LAPIS', xKem + (wKem - 4) / 2, yAtas + dekH / 2 + 8);

    /* Legenda bawah */
    ctx.font = '700 8.5px system-ui, sans-serif'; ctx.textAlign = 'left';
    ctx.fillStyle = '#0284c7'; ctx.fillRect(padX, H - 17, 10, 9); ctx.fillStyle = '#0f172a'; ctx.fillText('Eko (' + jEko + '/120)', padX + 13, H - 12);
    ctx.fillStyle = '#0f766e'; ctx.fillRect(padX + 86, H - 17, 10, 9); ctx.fillStyle = '#0f172a'; ctx.fillText('VIP (' + jVip + '/64)', padX + 99, H - 12);
    ctx.fillStyle = '#d97706'; ctx.fillRect(padX + 162, H - 17, 10, 9); ctx.fillStyle = '#0f172a'; ctx.fillText('VVIP (' + jVvip + '/40)', padX + 175, H - 12);
    ctx.fillStyle = '#cbd5e1'; ctx.fillRect(padX + 244, H - 17, 10, 9); ctx.fillStyle = '#475569'; ctx.fillText('Kosong', padX + 257, H - 12);
    return true;
  }

  g.KK_KAPAL = {
    SPEK_KAPAL: SPEK_KAPAL,
    PANGKAT: PANGKAT,
    pangkatDariTrip: pangkatDariTrip,
    siapkan: siapkan,
    aktif: aktif,
    lamarNahkoda: lamarNahkoda,
    berhentiNahkoda: berhentiNahkoda,
    pilihRuteTugas: pilihRuteTugas,
    infoJadwalHariIni: infoJadwalHariIni,
    mulaiStandbyBoarding: mulaiStandbyBoarding,
    urusSyahbandar: urusSyahbandar,
    mulaiBerlayar: mulaiBerlayar,
    aturGasSungai: aturGasSungai,
    aturMesinUtama: aturMesinUtama,
    aturKemudi: aturKemudi,
    toggleSorot: toggleSorot,
    aturCepat: aturCepat,
    bunyikanKlakson: bunyikanKlakson,
    langkahBerlayar: langkahBerlayar,
    tutupLaporanTrip: tutupLaporanTrip,
    gantiHari: gantiHari,
    gambarDenahKapal: gambarDenahKapal
  };
})(typeof window !== 'undefined' ? window : this);
