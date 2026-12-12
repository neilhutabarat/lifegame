/* silsilah.js — P615 (Tahap 9): Silsilah Keluarga Lengkap (Orang Tua, Mertua, Kakak/Adik Ipar & Saudara) + Momen Hari Raya & Mudik */
(function (g) {
  'use strict';

  var PEKERJAAN_LIST = [
    'PNS / ASN', 'Guru / Dosen', 'Dokter / Tenaga Medis', 'Perawat / Bidan',
    'Pengusaha / Wiraswasta', 'Pedagang / Toko', 'Karyawan Swasta', 'Manajer Perusahaan',
    'Programmer / IT', 'TNI / Polri', 'Petani / Pekebun', 'Nelayan',
    'Supir / Logistik', 'Teknisi / Bengkel', 'Akuntan / Bankir', 'Pengacara / Notaris',
    'Arsitek / Kontraktor', 'Chef / Kuliner', 'Ibu Rumah Tangga', 'Pensiunan', 'Mahasiswa / Pelajar'
  ];

  var ETNIS_LIST = [
    'Jawa', 'Sunda', 'Batak', 'Minangkabau', 'Melayu', 'Bugis', 'Makassar', 'Betawi',
    'Banjar', 'Dayak', 'Madura', 'Bali', 'Sasak', 'Minahasa', 'Toraja', 'Ambon',
    'Papua', 'Aceh', 'Lampung', 'Tionghoa', 'Arab-Indonesia', 'India-Indonesia',
    'Jepang', 'Korea', 'Jerman', 'Prancis', 'Inggris', 'Italia', 'Belanda', 'Turki', 'Eropa Lainnya', 'Lainnya'
  ];

  var AGAMA_LIST = ['Islam', 'Kristen', 'Katolik', 'Hindu', 'Buddha', 'Konghucu'];

  function namaKota(kabId) {
    if (!kabId) return 'Jakarta';
    if (g.KK_RUTE && g.KK_RUTE.nama) return g.KK_RUTE.nama(kabId);
    return kabId;
  }

  function daftarKotaPilihan() {
    var out = [], seen = {};
    function add(id, label) {
      if (!id || seen[id]) return;
      seen[id] = true;
      out.push({ id: id, nama: label || namaKota(id) });
    }
    var populer = [
      'jakarta', 'bandung', 'surabaya', 'semarang', 'yogyakarta', 'medan', 'palembang', 'padang', 'pekanbaru',
      'banda_aceh', 'lampung', 'pontianak', 'banjarmasin', 'balikpapan', 'samarinda', 'makassar', 'manado',
      'denpasar', 'mataram', 'kupang', 'ambon', 'jayapura', 'solo', 'malang', 'bogor', 'depok', 'bekasi', 'tangerang',
      'singapura', 'my_kuala_lumpur', 'th_bangkok', 'jp_tokyo', 'jp_osaka', 'kr_seoul', 'cn_beijing',
      'ae_dubai', 'sa_riyadh', 'in_delhi', 'de_berlin', 'de_munich', 'fr_paris', 'gb_london', 'nl_amsterdam', 'it_roma', 'ch_zurich', 'tr_istanbul'
    ];
    populer.forEach(function (id) {
      if (g.KK_RUTE && g.KK_RUTE.kota && g.KK_RUTE.kota[id]) add(id, namaKota(id));
    });
    if (g.KK_RUTE && g.KK_RUTE.kota) {
      Object.keys(g.KK_RUTE.kota).forEach(function (id) {
        if (out.length < 180) add(id, namaKota(id));
      });
    }
    return out;
  }

  function siapkan(S) {
    if (!S) return null;
    var pr = S.profil || {};
    var etDef = pr.etnis || 'Jawa';
    var agDef = pr.agama || 'Islam';
    var ktDef = S.kota || 'jakarta';
    if (!S.silsilah) {
      S.silsilah = {
        ortuPemain: {
          ayah: { nama: 'Bapak Hendra', usia: 54, pekerjaan: 'Wiraswasta', hidup: true },
          ibu: { nama: 'Ibu Sri Rahayu', usia: 51, pekerjaan: 'Ibu Rumah Tangga', hidup: true },
          etnis: etDef,
          agama: agDef,
          domisili: ktDef,
          hubungan: 84,
          terakhirKontak: S.hari || 0,
          terakhirMudik: -999
        },
        mertua: {
          ayah: { nama: 'Bapak Suryanto', usia: 56, pekerjaan: 'Pensiunan', hidup: true },
          ibu: { nama: 'Ibu Ratna Dewi', usia: 52, pekerjaan: 'Pedagang / Toko', hidup: true },
          etnis: etDef,
          agama: agDef,
          domisili: ktDef === 'jakarta' ? 'bandung' : 'jakarta',
          hubungan: 76,
          terakhirKontak: S.hari || 0,
          terakhirMudik: -999
        },
        kerabat: [],
        riwayatMudik: [],
        sudahNotifRayaTahun: {}
      };
    }
    var sl = S.silsilah;
    if (!sl.ortuPemain) sl.ortuPemain = { ayah: { nama: 'Bapak Hendra', usia: 54, pekerjaan: 'Wiraswasta', hidup: true }, ibu: { nama: 'Ibu Sri Rahayu', usia: 51, pekerjaan: 'Ibu Rumah Tangga', hidup: true }, etnis: etDef, agama: agDef, domisili: ktDef, hubungan: 84, terakhirKontak: S.hari || 0, terakhirMudik: -999 };
    if (!sl.mertua) sl.mertua = { ayah: { nama: 'Bapak Suryanto', usia: 56, pekerjaan: 'Pensiunan', hidup: true }, ibu: { nama: 'Ibu Ratna Dewi', usia: 52, pekerjaan: 'Pedagang / Toko', hidup: true }, etnis: etDef, agama: agDef, domisili: ktDef === 'jakarta' ? 'bandung' : 'jakarta', hubungan: 76, terakhirKontak: S.hari || 0, terakhirMudik: -999 };
    if (!Array.isArray(sl.kerabat)) sl.kerabat = [];
    if (!Array.isArray(sl.riwayatMudik)) sl.riwayatMudik = [];
    if (!sl.sudahNotifRayaTahun) sl.sudahNotifRayaTahun = {};
    return sl;
  }

  function simpanOrtu(S, pihak, data) {
    var sl = siapkan(S); if (!sl) return 'Data belum siap.';
    var tgt = pihak === 'mertua' ? sl.mertua : sl.ortuPemain;
    if (!tgt) return 'Pihak tidak valid.';
    if (data.namaAyah) tgt.ayah.nama = String(data.namaAyah).trim().slice(0, 28);
    if (data.kerjaAyah) tgt.ayah.pekerjaan = String(data.kerjaAyah).trim().slice(0, 32);
    if (data.usiaAyah != null && +data.usiaAyah >= 35 && +data.usiaAyah <= 95) tgt.ayah.usia = Math.round(+data.usiaAyah);
    if (data.namaIbu) tgt.ibu.nama = String(data.namaIbu).trim().slice(0, 28);
    if (data.kerjaIbu) tgt.ibu.pekerjaan = String(data.kerjaIbu).trim().slice(0, 32);
    if (data.usiaIbu != null && +data.usiaIbu >= 35 && +data.usiaIbu <= 95) tgt.ibu.usia = Math.round(+data.usiaIbu);
    if (data.etnis) tgt.etnis = String(data.etnis).trim();
    if (data.agama) tgt.agama = String(data.agama).trim();
    if (data.domisili) tgt.domisili = String(data.domisili).trim();
    return { ok: true, teks: '✅ Data ' + (pihak === 'mertua' ? 'Orang Tua Pasangan (Mertua)' : 'Orang Tua Kamu') + ' disimpan (' + tgt.etnis + ' · ' + tgt.agama + ' · ' + namaKota(tgt.domisili) + ').' };
  }

  function tambahKerabat(S, data) {
    var sl = siapkan(S); if (!sl) return 'Data belum siap.';
    var nm = String((data && data.nama) || '').trim().slice(0, 28);
    if (!nm) return 'Isi nama kakak/adik terlebih dahulu.';
    var peran = (data && data.peran) || 'adik_ipar';
    if (['kakak_ipar', 'adik_ipar', 'kakak_kandung', 'adik_kandung'].indexOf(peran) < 0) peran = 'adik_ipar';
    var gender = (data && data.gender) === 'cowok' ? 'cowok' : 'cewek';
    var usia = Math.max(12, Math.min(75, Math.round(+(data && data.usia) || 26)));
    var refOrtu = (peran === 'kakak_ipar' || peran === 'adik_ipar') ? sl.mertua : sl.ortuPemain;
    var item = {
      id: 'krb_' + Date.now().toString(36) + '_' + Math.floor(Math.random() * 999),
      nama: nm,
      peran: peran,
      gender: gender,
      usia: usia,
      etnis: (data && data.etnis) || refOrtu.etnis || 'Jawa',
      agama: (data && data.agama) || refOrtu.agama || 'Islam',
      pekerjaan: (data && data.pekerjaan) || 'Karyawan Swasta',
      domisili: (data && data.domisili) || refOrtu.domisili || S.kota || 'jakarta',
      pasanganNama: String((data && data.pasanganNama) || '').trim().slice(0, 24),
      jumlahAnak: Math.max(0, Math.min(8, Math.round(+(data && data.jumlahAnak) || 0))),
      hubungan: 72,
      terakhirKontak: S.hari || 0
    };
    sl.kerabat.push(item);
    return { ok: true, item: item, teks: '✅ ' + item.nama + ' (' + labelPeran(peran) + ' · ' + item.pekerjaan + ' · ' + namaKota(item.domisili) + ') ditambahkan ke silsilah keluarga!' };
  }

  function hapusKerabat(S, id) {
    var sl = siapkan(S); if (!sl) return false;
    var sbl = sl.kerabat.length;
    sl.kerabat = sl.kerabat.filter(function (k) { return k && k.id !== id; });
    return sl.kerabat.length < sbl;
  }

  function labelPeran(p) {
    return {
      kakak_ipar: 'Kakak Ipar (Saudara Pasangan)',
      adik_ipar: 'Adik Ipar (Saudara Pasangan)',
      kakak_kandung: 'Kakak Kandung',
      adik_kandung: 'Adik Kandung'
    }[p] || 'Kerabat';
  }

  function semuaAgamaKeluarga(S) {
    var sl = siapkan(S), out = {};
    if (S && S.profil && S.profil.agama) out[S.profil.agama] = true;
    if (sl && sl.ortuPemain && sl.ortuPemain.agama) out[sl.ortuPemain.agama] = true;
    if (sl && sl.mertua && sl.mertua.agama) out[sl.mertua.agama] = true;
    return out;
  }

  function infoHariRayaAktif(S) {
    if (!S || !g.KK_KAL) return null;
    var KAL = g.KK_KAL, n = S.hari || 0, t = KAL.tgl(n);
    var ags = semuaAgamaKeluarga(S);
    var sl = siapkan(S);
    var adaTionghoa = (S.profil && S.profil.etnis === 'Tionghoa') || (sl && (sl.ortuPemain.etnis === 'Tionghoa' || sl.mertua.etnis === 'Tionghoa'));
    var ev = KAL.eventVisual ? KAL.eventVisual(n, S.menit || 600) : {};

    /* 1. Idulfitri / Mudik Lebaran (H-7 s/d H+7) */
    var leb = KAL.lebaranTahun ? KAL.lebaranTahun(t.y) : null;
    if (ags.Islam && leb != null && n >= leb - 7 && n <= leb + 7) {
      var sel = leb - n;
      return {
        kode: 'lebaran_' + t.y, nama: 'Idulfitri / Lebaran ' + t.y, ikon: '🌙', tradisi: 'Mudik Lebaran, Sungkeman & Bagi THR',
        hTeks: sel > 0 ? ('H−' + sel) : sel === 0 ? 'Hari H Lebaran' : ('H+' + (-sel)),
        bonusHubungan: 22
      };
    }
    /* 2. Iduladha */
    if (ags.Islam && ev.iduladha) {
      return { kode: 'iduladha_' + t.y, nama: 'Iduladha ' + t.y, ikon: '🕌', tradisi: 'Kurban & Makan Bersama Keluarga', hTeks: 'Hari Raya', bonusHubungan: 16 };
    }
    /* 3. Natal (20 Des – 28 Des) */
    if ((ags.Kristen || ags.Katolik) && t.m === 12 && t.d >= 20 && t.d <= 28) {
      var selN = 25 - t.d;
      return {
        kode: 'natal_' + t.y, nama: 'Hari Raya Natal ' + t.y, ikon: '🎄', tradisi: 'Mudik Natal, Tukar Kado & Makan Malam',
        hTeks: selN > 0 ? ('H−' + selN) : selN === 0 ? 'Hari Natal' : ('H+' + (-selN)),
        bonusHubungan: 22
      };
    }
    /* 4. Imlek */
    if ((ags.Konghucu || ags.Buddha || adaTionghoa) && ev.imlek) {
      return { kode: 'imlek_' + t.y, nama: 'Tahun Baru Imlek ' + t.y, ikon: '🏮', tradisi: 'Mudik Imlek, Makan Reuni & Bagi Angpao', hTeks: 'Perayaan Imlek', bonusHubungan: 20 };
    }
    /* 5. Nyepi */
    if (ags.Hindu && ev.nyepi) {
      return { kode: 'nyepi_' + t.y, nama: 'Hari Raya Nyepi ' + t.y, ikon: '🛕', tradisi: 'Pulang Kampung & Sembahyang Keluarga', hTeks: 'Hari Raya', bonusHubungan: 18 };
    }
    /* 6. Waisak */
    if (ags.Buddha && ev.waisak) {
      return { kode: 'waisak_' + t.y, nama: 'Hari Raya Waisak ' + t.y, ikon: '🪷', tradisi: 'Kumpul Keluarga & Doa Bersama', hTeks: 'Hari Raya', bonusHubungan: 18 };
    }
    /* 7. Tahun Baru (30 Des – 2 Jan) */
    if ((t.m === 12 && t.d >= 30) || (t.m === 1 && t.d <= 2)) {
      return { kode: 'tahunbaru_' + t.y, nama: 'Libur Tahun Baru', ikon: '🎆', tradisi: 'Kumpul & Bakar-bakar Bersama Keluarga', hTeks: 'Libur Akhir Tahun', bonusHubungan: 14 };
    }
    return null;
  }

  function kontakKerabat(S, target, aksi, nominalRp) {
    var sl = siapkan(S); if (!sl) return 'Data belum siap.';
    var obj = null, lbl = '';
    if (target === 'ortu') { obj = sl.ortuPemain; lbl = sl.ortuPemain.ayah.nama + ' & ' + sl.ortuPemain.ibu.nama; }
    else if (target === 'mertua') { obj = sl.mertua; lbl = sl.mertua.ayah.nama + ' & ' + sl.mertua.ibu.nama; }
    else {
      obj = sl.kerabat.filter(function (k) { return k && k.id === target; })[0];
      if (obj) lbl = obj.nama + ' (' + labelPeran(obj.peran) + ')';
    }
    if (!obj) return 'Anggota silsilah tidak ditemukan.';
    if (aksi === 'telepon') {
      obj.hubungan = Math.min(100, (obj.hubungan || 70) + 6);
      obj.terakhirKontak = S.hari || 0;
      if (g.KK_HIDUP && g.KK_HIDUP.ubahStres) g.KK_HIDUP.ubahStres(S, -6);
      var raya = infoHariRayaAktif(S);
      return {
        ok: true, menit: 12,
        teks: '📞 Video call hangat dengan ' + lbl + ' di ' + namaKota(obj.domisili) + (raya ? (' sambil ucapkan selamat ' + raya.nama) : '') + '! Hubungan naik jadi ' + Math.round(obj.hubungan) + '%.'
      };
    }
    if (aksi === 'kirim') {
      var nom = Math.max(50000, Math.round(+nominalRp || 250000));
      var metK = (S && S._metodeBayar) || 'bank';
      var byr = (g.KK_UANG && g.KK_UANG.bayarPilihan)
        ? (g.KK_UANG.bayarPilihan(S, nom, 'Kirim uang/THR ke ' + lbl, metK, { tanpaIndeks: true }) === true ||
           g.KK_UANG.bayarPilihan(S, nom, 'Kirim uang/THR ke ' + lbl, 'dompet', { tanpaIndeks: true }) === true ||
           g.KK_UANG.bayarPilihan(S, nom, 'Kirim uang/THR ke ' + lbl, 'ewallet', { tanpaIndeks: true }) === true)
        : false;
      if (byr !== true) return 'Saldo tidak cukup untuk mengirim uang.';
      var naik = nom >= 2000000 ? 18 : nom >= 500000 ? 12 : 8;
      obj.hubungan = Math.min(100, (obj.hubungan || 70) + naik);
      obj.terakhirKontak = S.hari || 0;
      if (target === 'mertua' || (obj.peran && /ipar/.test(obj.peran))) {
        var pas = g.KK_DIRI && g.KK_DIRI.pasanganAktif ? g.KK_DIRI.pasanganAktif(S) : null;
        if (pas) { pas.bahagia = Math.min(100, (pas.bahagia || 75) + 8); pas.perasaan = Math.min(100, (pas.perasaan || 75) + 6); }
      }
      var fmt = (g.KK_LN && g.KK_LN.formatDariRp) ? g.KK_LN.formatDariRp(S, nom) : ('Rp' + nom.toLocaleString('id-ID'));
      return { ok: true, menit: 5, teks: '💸 Kirim ' + fmt + ' (uang/THR) untuk ' + lbl + ' berhasil! Mereka sangat terharu, hubungan ' + Math.round(obj.hubungan) + '%.' };
    }
    return 'Aksi tidak dikenal.';
  }

  function estimasiMudik(S, target) {
    var sl = siapkan(S); if (!sl) return null;
    var obj = target === 'ortu' ? sl.ortuPemain : target === 'mertua' ? sl.mertua : sl.kerabat.filter(function (k) { return k && k.id === target; })[0];
    if (!obj) return null;
    var asal = (g.KK_DIRI && g.KK_DIRI.kabDi) ? (g.KK_DIRI.kabDi(S) || S.kota) : (S.kota || 'jakarta');
    var tuj = obj.domisili || asal;
    var sekota = asal === tuj;
    var km = 8;
    if (!sekota && g.KK_RUTE && g.KK_RUTE.jalur) {
      var jl = g.KK_RUTE.jalur(asal, tuj);
      km = (jl && jl.km) ? jl.km : 420;
    }
    var pas = (g.KK_DIRI && g.KK_DIRI.daftarPasangan) ? g.KK_DIRI.daftarPasangan(S)[0] : null;
    var jmlOrang = 1 + (pas ? 1 : 0);
    var biayaJalan = sekota ? 35000 : Math.round(Math.min(6500000, Math.max(120000, km * 850 * jmlOrang)) / 10000) * 10000;
    var menitJalan = sekota ? 45 : Math.min(360, Math.max(75, Math.round(km * 0.45)));
    return {
      target: target,
      namaTujuan: target === 'ortu' ? (obj.ayah.nama + ' & ' + obj.ibu.nama) : target === 'mertua' ? (obj.ayah.nama + ' & ' + obj.ibu.nama) : obj.nama,
      domisili: tuj, domisiliNama: namaKota(tuj),
      sekota: sekota, km: km, biayaJalan: biayaJalan, menitJalan: menitJalan, jmlOrang: jmlOrang
    };
  }

  function jalankanMudik(S, target, olehOlehRp) {
    var sl = siapkan(S); if (!sl) return 'Data belum siap.';
    var est = estimasiMudik(S, target);
    if (!est) return 'Tujuan mudik/kunjungan tidak ditemukan.';
    var obj = target === 'ortu' ? sl.ortuPemain : target === 'mertua' ? sl.mertua : sl.kerabat.filter(function (k) { return k && k.id === target; })[0];
    var oleh = Math.max(0, Math.round(+olehOlehRp || 0));
    var totalBiaya = est.biayaJalan + oleh;
    if (totalBiaya > 0) {
      var metM = (S && S._metodeBayar) || 'bank';
      var byr = (g.KK_UANG && g.KK_UANG.bayarPilihan)
        ? (g.KK_UANG.bayarPilihan(S, totalBiaya, 'Mudik / Silaturahmi ke ' + est.domisiliNama, metM, { tanpaIndeks: true }) === true ||
           g.KK_UANG.bayarPilihan(S, totalBiaya, 'Mudik / Silaturahmi ke ' + est.domisiliNama, 'dompet', { tanpaIndeks: true }) === true ||
           g.KK_UANG.bayarPilihan(S, totalBiaya, 'Mudik / Silaturahmi ke ' + est.domisiliNama, 'ewallet', { tanpaIndeks: true }) === true)
        : false;
      if (byr !== true) return 'Saldo tidak cukup untuk perjalanan mudik & oleh-oleh.';
    }
    var raya = infoHariRayaAktif(S);
    var bonus = (raya ? raya.bonusHubungan : 14) + (oleh >= 1000000 ? 12 : oleh >= 250000 ? 7 : 0);
    obj.hubungan = Math.min(100, (obj.hubungan || 75) + bonus);
    obj.terakhirKontak = S.hari || 0;
    obj.terakhirMudik = S.hari || 0;
    /* Jika mudik saat Hari Raya, semua kerabat di pihak yang sama ikut senang */
    if (raya && (target === 'ortu' || target === 'mertua')) {
      sl.kerabat.forEach(function (kr) {
        if (!kr) return;
        var cocok = (target === 'mertua' && /ipar/.test(kr.peran)) || (target === 'ortu' && /kandung/.test(kr.peran));
        if (cocok) kr.hubungan = Math.min(100, (kr.hubungan || 70) + 12);
      });
    }
    var pas = (g.KK_DIRI && g.KK_DIRI.daftarPasangan) ? g.KK_DIRI.daftarPasangan(S)[0] : null;
    if (pas) { pas.bahagia = Math.min(100, (pas.bahagia || 75) + (raya ? 16 : 10)); pas.perasaan = Math.min(100, (pas.perasaan || 75) + 10); }
    if (S.diri) {
      S.diri.kenyang = 100; S.diri.minum = 100;
      S.diri.stamina = Math.min(g.KK_STAMINA_MAKS ? g.KK_STAMINA_MAKS(S) : 100, (S.diri.stamina || 60) + 22);
    }
    if (g.KK_HIDUP && g.KK_HIDUP.ubahStres) g.KK_HIDUP.ubahStres(S, raya ? -30 : -18);
    sl.riwayatMudik.unshift({
      hari: S.hari || 0, target: target, nama: est.namaTujuan, kota: est.domisiliNama,
      momen: raya ? raya.nama : 'Silaturahmi Keluarga', biaya: totalBiaya
    });
    if (sl.riwayatMudik.length > 15) sl.riwayatMudik = sl.riwayatMudik.slice(0, 15);
    return {
      ok: true, menit: est.menitJalan + 60, raya: raya,
      teks: (raya ? (raya.ikon + ' Mudik ' + raya.nama + ' ke rumah ') : '🏡 Silaturahmi ke rumah ') + est.namaTujuan + ' di ' + est.domisiliNama +
        (pas ? (' bersama ' + pas.nama) : '') + ' selesai! ' + (raya ? (raya.tradisi + ' penuh kehangatan! ') : 'Makan masakan rumah & melepas rindu. ') +
        'Hubungan naik ke ' + Math.round(obj.hubungan) + '%, stres turun drastis!'
    };
  }

  function gantiHari(S, nLama, nBaru) {
    var kabar = [];
    var sl = siapkan(S); if (!sl) return kabar;
    var raya = infoHariRayaAktif(S);
    if (raya && !sl.sudahNotifRayaTahun[raya.kode]) {
      sl.sudahNotifRayaTahun[raya.kode] = true;
      kabar.push(raya.ikon + ' Momen ' + raya.nama + ' (' + raya.hTeks + ')! ' + sl.ortuPemain.ibu.nama + ' di ' + namaKota(sl.ortuPemain.domisili) + ' & mertua di ' + namaKota(sl.mertua.domisili) + ' menanti kabar mudikmu di HP → Keluarga → Silsilah & Mudik.');
    }
    return kabar;
  }

  g.KK_SILSILAH = {
    PEKERJAAN_LIST: PEKERJAAN_LIST,
    ETNIS_LIST: ETNIS_LIST,
    AGAMA_LIST: AGAMA_LIST,
    siapkan: siapkan,
    simpanOrtu: simpanOrtu,
    tambahKerabat: tambahKerabat,
    hapusKerabat: hapusKerabat,
    labelPeran: labelPeran,
    daftarKotaPilihan: daftarKotaPilihan,
    infoHariRayaAktif: infoHariRayaAktif,
    kontakKerabat: kontakKerabat,
    estimasiMudik: estimasiMudik,
    jalankanMudik: jalankanMudik,
    gantiHari: gantiHari
  };
})(window);
