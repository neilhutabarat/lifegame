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
    gantiHari: gantiHari,
    gambarDenahKapal: gambarDenahKapal
  };
})(typeof window !== 'undefined' ? window : this);
