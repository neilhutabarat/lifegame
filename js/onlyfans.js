/* js/onlyfans.js — P257 (Poin 10): Karier Profesional Konten Kreator OnlyFans
   - Penghasilan murni dari langganan bulanan penonton (bukan gaji tetap) + tips Live Video
   - 4 Pilihan Privasi Wajah: Tutup Wajah (Blur), Pakai Topeng, Tidak Menampakkan Wajah, Bodoamat Full Wajah
   - Bisa Solo, Cari Partner Kolab, atau Bersama Pasangan Sendiri (dengan tahap Izin Pasangan & Progres Ajak Partner tanpa marah)
   - Mekanik Viral Realistis: 0,35% Viral di Indonesia (risiko cibiran masyarakat & penjara UU ITE), 35–50% Viral Luar Negeri (ledakan subscriber!)
   - Live Video dengan Live Chat penonton aktif & tips USD
   - Koleksi Video lengkap dengan thumbnail visual (non-playable), jumlah tayang, like, komentar & cuplikan chat */
(function (g) {
  'use strict';

  var KURS_USD = 15500;
  var PRIVASI = [
    { id: 'tutup_wajah', nama: 'Tutup Wajah (Blur)', ikon: '🌫️', multSub: 0.85, multViral: 0.90, risikoTangkap: 0.15, ket: 'Wajah diblur rapi — privasi aman, risiko dikenali sangat rendah.' },
    { id: 'topeng', nama: 'Pakai Topeng Estetik', ikon: '🎭', multSub: 1.05, multViral: 1.05, risikoTangkap: 0.20, ket: 'Topeng elegan misterius — sangat disukai penonton luar negeri!' },
    { id: 'tanpa_wajah', nama: 'Tidak Menampakkan Wajah', ikon: '🎥', multSub: 0.92, multViral: 0.95, risikoTangkap: 0.08, ket: 'Angle kamera estetik dari leher ke bawah — privasi paling aman.' },
    { id: 'full_face', nama: 'Bodoamat Tampil Full Wajah', ikon: '✨', multSub: 1.48, multViral: 1.25, risikoTangkap: 0.78, ket: 'Tampil percaya diri penuh! Subscriber & viral luar negeri melejit drastis, tapi paling berisiko jika bocor viral di Indonesia.' }
  ];

  var TEMA_VIDEO = [
    { id: 'glamour', nama: 'Glamour Lingerie & Ring Light', ikon: '💡', dur: '12:40', warna: ['#4c1d95', '#db2777'], kualitas: 1.0, stamina: 12 },
    { id: 'cosplay', nama: 'Cosplay Anime / Maid Studio Neon', ikon: '🎀', dur: '18:15', warna: ['#1e1b4b', '#ec4899'], kualitas: 1.18, stamina: 15 },
    { id: 'hotel_vip', nama: 'Private Luxury Suite Cinematic 4K', ikon: '🥂', dur: '24:30', warna: ['#0f172a', '#be123c'], kualitas: 1.35, stamina: 18 },
    { id: 'couple_intimate', nama: 'Intimate Collab / Pasangan Premium', ikon: '🔥', dur: '28:50', warna: ['#450a0a', '#e11d48'], kualitas: 1.55, stamina: 22, perluPartner: true },
    { id: 'bathtub_foam', nama: 'Jacuzzi & Foam Aesthetic Shoot', ikon: '🛁', dur: '15:20', warna: ['#0c4a6e', '#0284c7'], kualitas: 1.15, stamina: 14 },
    { id: 'asmr_vip', nama: 'Midnight Soft Whisper & Tease VIP', ikon: '🎧', dur: '21:10', warna: ['#312e81', '#7c3aed'], kualitas: 1.22, stamina: 12 }
  ];

  var PARTNER_FREELANCE = [
    { id: 'of_p1', nama: 'Aurelia Vex', gender: 'cewek', usia: 23, fee: 850000, dayaTarik: 1.25, ket: 'Model studio freelance profesional, luwes depan kamera 4K.' },
    { id: 'of_p2', nama: 'Kendra Luxe', gender: 'cewek', usia: 25, fee: 1200000, dayaTarik: 1.40, ket: 'Kreator kolab berpengalaman dengan basis fans Asia & Eropa.' },
    { id: 'of_p3', nama: 'Marco Vance', gender: 'cowok', usia: 26, fee: 900000, dayaTarik: 1.30, ket: 'Partner gym & konten profesional, menjaga privasi kontrak.' },
    { id: 'of_p4', nama: 'Reno Valen', gender: 'cowok', usia: 24, fee: 750000, dayaTarik: 1.20, ket: 'Fotografer sekaligus partner konten studio estetik.' }
  ];

  var CHAT_PENONTON = [
    { user: 'alex_uk99', msg: 'OMG lighting & vibe-nya keren banget!! 😍🔥', tip: 0 },
    { user: 'tokyo_vip', msg: 'Worth every dollar subscribe di sini! 💖', tip: 15 },
    { user: 'lucas_de', msg: 'Hello from Germany! Topengnya estetik parah 🎭', tip: 10 },
    { user: 'mike_nyc', msg: 'Just renewed my monthly sub! Keep it up 🔥🔥', tip: 25 },
    { user: 'sakura_jp', msg: 'Kualitas kameranya cinematic banget 4K!!', tip: 0 },
    { user: 'sultan_sg', msg: 'Request pose spesial dong kak, ini tip buat studio 💎', tip: 50 },
    { user: 'david_au', msg: 'Best creator from SEA right now!! 🙌', tip: 20 },
    { user: 'chloe_fr', msg: 'Magnifique!! Love the neon studio setup ✨', tip: 0 },
    { user: 'anon_my', msg: 'Bangga lihat kualitas produksi profesional begini 👏', tip: 5 },
    { user: 'eric_ca', msg: 'Drop more collab videos please!! 🔥', tip: 15 },
    { user: 'jason_us', msg: 'Sending love from California! ❤️', tip: 30 },
    { user: 'kevin_nl', msg: 'Instant fan! Subscribed for 6 months! 💙', tip: 40 }
  ];

  var KOMEN_VIDEO = [
    'Produksinya rapi banget kayak studio luar negeri 🔥',
    'Worth it banget langganan tiap bulan di sini!',
    'Angle kameranya estetik parah, lanjut part 2 dong 😍',
    'Best subscription this month! 10/10 ❤️',
    'Lighting neon + konsepnya beda dari yang lain ✨',
    'Langsung perpanjang langganan otomatis bulan depan!'
  ];

  function rp(n) { return 'Rp' + Math.round(n || 0).toLocaleString('id-ID'); }
  function usd(n) { return '$' + (Math.round((n || 0) * 100) / 100).toFixed(2); }
  function acak(a) { return a[Math.floor(Math.random() * a.length)]; }
  function cariPrivasi(id) {
    for (var i = 0; i < PRIVASI.length; i++) if (PRIVASI[i].id === id) return PRIVASI[i];
    return PRIVASI[1];
  }
  function cariTema(id) {
    for (var i = 0; i < TEMA_VIDEO.length; i++) if (TEMA_VIDEO[i].id === id) return TEMA_VIDEO[i];
    return TEMA_VIDEO[0];
  }

  function siapkan(S) {
    if (!S.onlyfans) {
      S.onlyfans = {
        aktif: false,
        username: '',
        hargaSubUsd: 12,
        privasi: 'topeng',
        subscribers: 0,
        saldoUsd: 0,
        totalPendapatanRp: 0,
        totalViews: 0,
        viralGlobalCount: 0,
        viralIndoCount: 0,
        cibiranIndo: 0,
        hariBayarSubTerakhir: 0,
        video: [],
        izinPasangan: {},     /* { [partnerKey]: { progres: 0..100, setuju: bool, partnerProgres: 0..100, partnerSetuju: bool, openMinded: bool } } */
        live: null            /* { aktif, viewers, likes, tipUsd, chat: [{user,msg,tip}], durasiMenit, mulaiJam } */
      };
    }
    var of = S.onlyfans;
    if (!of.video) of.video = [];
    if (!of.izinPasangan) of.izinPasangan = {};
    return of;
  }

  function pasanganPemain(S) {
    var list = [];
    var seen = {};
    function pushItem(id, nama, gender, status, tampilan, usia) {
      var k = String(id || nama).toLowerCase();
      if (seen[k]) return;
      seen[k] = 1;
      list.push({ id: id, nama: nama, gender: gender || 'cewek', status: status, tampilan: tampilan || null, usia: usia || 24 });
    }
    (S.keluarga || []).forEach(function (kl) {
      if (kl && (kl.peran === 'istri' || kl.peran === 'suami' || kl.peran === 'pasangan' || kl.livingTogether || kl.peran === 'serumah')) {
        pushItem(kl.temanId || kl.id, kl.nama, kl.gender, kl.peran === 'istri' || kl.peran === 'suami' ? 'Pasangan Sah' : 'Living Together', kl.tampilan, kl.usia);
      }
    });
    (S.teman || []).forEach(function (tm) {
      if (tm && (tm.peran === 'pacar' || tm.livingTogether || tm.menikah)) {
        pushItem(tm.id, tm.nama, tm.gender, tm.menikah ? 'Pasangan Sah' : tm.livingTogether ? 'Living Together' : 'Pacar', tm.tampilan, tm.usia);
      }
    });
    return list;
  }

  function statusIzin(S, partnerId) {
    var of = siapkan(S);
    if (!of.izinPasangan[partnerId]) {
      /* Sebagian pasangan langsung setuju (open-minded ~28%), sebagian perlu proses diskusi panjang yang tenang tanpa marah */
      var hash = 0, str = String(partnerId || 'p');
      for (var i = 0; i < str.length; i++) hash = ((hash * 31) + str.charCodeAt(i)) % 1000;
      of.izinPasangan[partnerId] = {
        progres: 0,
        setuju: false,
        partnerProgres: 0,
        partnerSetuju: false,
        langsungIzin: (hash % 100) < 28,
        langsungPartner: ((hash * 7) % 100) < 25
      };
    }
    return of.izinPasangan[partnerId];
  }

  function semuaPasanganSetuju(S) {
    var ps = pasanganPemain(S);
    if (!ps.length) return true;
    for (var i = 0; i < ps.length; i++) {
      if (!statusIzin(S, ps[i].id).setuju) return false;
    }
    return true;
  }

  function daftarAkun(S, username) {
    var of = siapkan(S);
    if (of.aktif) return 'Akun kreator OnlyFans kamu sudah aktif (@' + of.username + ').';
    var nm = String(username || S.namaPemain || 'creator').toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 18) || 'creator_id';
    of.aktif = true;
    of.username = nm;
    of.hariBayarSubTerakhir = S.hari || 0;
    of.subscribers = Math.max(of.subscribers || 0, 12);
    return { ok: true, teks: '💙 Akun Kreator OnlyFans @' + nm + ' resmi aktif! Atur privasi wajah, minta izin pasangan (jika punya), lalu unggah konten atau Live Video.' };
  }

  function aturHargaSub(S, hargaUsd) {
    var of = siapkan(S);
    var h = Math.max(5, Math.min(50, Math.round(Number(hargaUsd) || 12)));
    of.hargaSubUsd = h;
    return { ok: true, teks: '💵 Harga langganan bulanan diubah menjadi ' + usd(h) + '/bulan (' + rp(h * KURS_USD) + ').' };
  }

  function aturPrivasi(S, privId) {
    var of = siapkan(S);
    var p = cariPrivasi(privId);
    of.privasi = p.id;
    return { ok: true, teks: p.ikon + ' Mode tampil diatur ke: ' + p.nama + '.' };
  }

  /* Tahap 1: Minta izin pasangan (pasangan tidak marah, tapi perlu diskusi panjang sampai 100% setuju; ada yg langsung setuju!) */
  function bicarakanIzinPasangan(S, partnerId) {
    var of = siapkan(S);
    var ps = pasanganPemain(S).filter(function (x) { return x.id === partnerId; })[0];
    if (!ps) return 'Pasangan tidak ditemukan.';
    var st = statusIzin(S, partnerId);
    if (st.setuju) return ps.nama + ' sudah menyetujui kariermu sebagai konten kreator OnlyFans.';
    if (st.langsungIzin && st.progres === 0) {
      st.progres = 100;
      st.setuju = true;
      return { ok: true, teks: '💬 ' + ps.nama + ' mendengarkan dengan tenang dan langsung setuju! "Asal profesional, jaga privasi & tetap sayang sama aku, aku dukung penuh!" (Izin 100% ✅)' };
    }
    var naik = 22 + Math.floor(Math.random() * 16); /* 22-37% per sesi diskusi panjang */
    st.progres = Math.min(100, (st.progres || 0) + naik);
    if (st.progres >= 100) {
      st.setuju = true;
      return { ok: true, teks: '✅ Setelah diskusi panjang & terbuka, ' + ps.nama + ' akhirnya 100% setuju dan mendukung karier konten kreator OnlyFans-mu! Sekarang kamu juga bisa mulai mengajaknya jadi partner konten.' };
    }
    return { ok: true, teks: '💬 Kamu berdiskusi panjang & tenang dengan ' + ps.nama + ' soal keamanan privasi dan potensi penghasilan dolar. Ia tidak marah dan makin paham (Progres Izin: ' + st.progres + '%).' };
  }

  /* Tahap 2: Ajak pasangan jadi partner konten (setelah setuju izin; ada yg langsung setuju, ada yg butuh progres!) */
  function ajakPasanganPartner(S, partnerId) {
    var of = siapkan(S);
    var ps = pasanganPemain(S).filter(function (x) { return x.id === partnerId; })[0];
    if (!ps) return 'Pasangan tidak ditemukan.';
    var st = statusIzin(S, partnerId);
    if (!st.setuju) return 'Minta izin ' + ps.nama + ' terlebih dahulu sampai 100% setuju sebelum mengajaknya jadi partner konten.';
    if (st.partnerSetuju) return ps.nama + ' sudah bersedia menjadi partner kontenmu!';
    if (st.langsungPartner && st.partnerProgres === 0) {
      st.partnerProgres = 100;
      st.partnerSetuju = true;
      return { ok: true, teks: '🔥 ' + ps.nama + ' tersenyum dan langsung setuju jadi partner konten! "Boleh banget, sekalian kita pakai topeng / angle estetik biar makin seru!" (Partner Konten Aktif ✅)' };
    }
    var naik = 25 + Math.floor(Math.random() * 20);
    st.partnerProgres = Math.min(100, (st.partnerProgres || 0) + naik);
    if (st.partnerProgres >= 100) {
      st.partnerSetuju = true;
      return { ok: true, teks: '💖 ' + ps.nama + ' sekarang resmi 100% setuju menjadi Partner Konten OnlyFans bersamamu! Kamu bisa memilihnya di menu Buat Konten.' };
    }
    return { ok: true, teks: '💬 Kamu membujuk halus ' + ps.nama + ' untuk tampil bareng sebagai partner konten (bisa tutup wajah/topeng). Ia tampak tertarik dan mulai nyaman (Progres Partner: ' + st.partnerProgres + '%).' };
  }

  function daftarPartnerTersedia(S) {
    var gPem = (S.profil && S.profil.gender) || 'cewek';
    var out = [{ id: 'solo', nama: 'Solo (Sendiri)', tipe: 'solo', fee: 0, dayaTarik: 1.0, gender: gPem, tampilan: null }];
    /* Pasangan sendiri yang sudah setuju jadi partner */
    pasanganPemain(S).forEach(function (ps) {
      var st = statusIzin(S, ps.id);
      if (st.setuju && st.partnerSetuju) {
        out.push({ id: 'pasangan:' + ps.id, nama: ps.nama + ' (' + ps.status + ')', tipe: 'pasangan', fee: 0, dayaTarik: 1.55, gender: ps.gender, tampilan: ps.tampilan, usia: ps.usia });
      }
    });
    /* Partner freelance profesional (lawan jenis — menjaga konsistensi anti-LGBTQ+) */
    PARTNER_FREELANCE.forEach(function (pf) {
      if (pf.gender !== gPem) {
        out.push({ id: pf.id, nama: pf.nama + ' (Partner Kolab)', tipe: 'kolab', fee: pf.fee, dayaTarik: pf.dayaTarik, gender: pf.gender, tampilan: null, usia: pf.usia });
      }
    });
    return out;
  }

  function buatKontenVideo(S, temaId, partnerSelId, privasiId) {
    var of = siapkan(S);
    if (!of.aktif) return 'Aktifkan akun Kreator OnlyFans terlebih dahulu.';
    if (!semuaPasanganSetuju(S)) {
      return '💬 Kamu punya pasangan — bicarakan & dapatkan izin pasanganmu dulu di tab Pasangan & Partner sampai 100% setuju sebelum produksi konten!';
    }
    var tema = cariTema(temaId);
    var priv = cariPrivasi(privasiId || of.privasi);
    of.privasi = priv.id;
    var partners = daftarPartnerTersedia(S);
    var pt = partners.filter(function (x) { return x.id === partnerSelId; })[0] || partners[0];
    if (tema.perluPartner && pt.id === 'solo') {
      return 'Tema "' + tema.nama + '" membutuhkan partner! Pilih Pasangan yang sudah setuju atau Partner Kolab.';
    }
    if (S.diri && (S.diri.stamina || 0) < tema.stamina) {
      return 'Stamina terlalu lelah untuk syuting studio (butuh minimal ' + tema.stamina + '%). Istirahat/makan dulu.';
    }
    if (pt.fee > 0) {
      var byr = g.KK_UANG && g.KK_UANG.bayarPilihan ? g.KK_UANG.bayarPilihan(S, pt.fee, 'Fee Partner Kolab OnlyFans (' + pt.nama + ')', S._metodeBayar || 'bank') : 'Saldo tidak cukup.';
      if (byr !== true) return byr;
    }
    if (S.diri) S.diri.stamina = Math.max(0, (S.diri.stamina || 50) - tema.stamina);

    /* Hitung Viral Luar Negeri (35%–50%) & Viral Indonesia (TEPAT 0,35% = 0.0035!) */
    var peluangViralLuar = Math.min(0.50, Math.max(0.35, (0.36 + Math.random() * 0.14) * priv.multViral * (pt.id !== 'solo' ? 1.06 : 1.0)));
    var viralLuar = Math.random() < peluangViralLuar;
    var viralIndo = Math.random() < 0.0035; /* 0.35% peluang viral di Indonesia (situs diblokir di ID) */

    var baseViews = Math.round((800 + (of.subscribers || 10) * (14 + Math.random() * 18)) * tema.kualitas * pt.dayaTarik * priv.multSub);
    if (viralLuar) baseViews = Math.round(baseViews * (4.5 + Math.random() * 6.5) + 18000 + Math.random() * 65000);
    if (viralIndo) baseViews = Math.round(baseViews + 25000 + Math.random() * 45000);

    var likes = Math.round(baseViews * (0.09 + Math.random() * 0.08));
    var comments = Math.round(likes * (0.06 + Math.random() * 0.07)) + 4;
    var subBaru = Math.max(2, Math.round((viralLuar ? (95 + Math.random() * 240) : (6 + Math.random() * 22)) * priv.multSub * pt.dayaTarik * (15 / Math.max(8, of.hargaSubUsd))));
    of.subscribers = (of.subscribers || 0) + subBaru;
    of.totalViews = (of.totalViews || 0) + baseViews;
    if (viralLuar) of.viralGlobalCount = (of.viralGlobalCount || 0) + 1;

    /* Langganan baru langsung bayar bulan pertama ke saldo USD kreator (potongan platform OnlyFans 20%) */
    var pemasukanUsd = Math.round(subBaru * of.hargaSubUsd * 0.80 * 100) / 100;
    of.saldoUsd = Math.round(((of.saldoUsd || 0) + pemasukanUsd) * 100) / 100;

    var vid = {
      id: 'vid_' + Date.now() + '_' + Math.floor(Math.random() * 999),
      judul: tema.nama + (pt.id !== 'solo' ? (' ft. ' + pt.nama.split(' (')[0]) : ' (Solo)'),
      temaId: tema.id,
      ikon: tema.ikon,
      warna: tema.warna,
      durasi: tema.dur,
      privasi: priv.id,
      privasiLabel: priv.nama,
      partnerNama: pt.id === 'solo' ? 'Solo' : pt.nama,
      hari: S.hari || 0,
      views: baseViews,
      likes: likes,
      comments: comments,
      komentarTop: [acak(KOMEN_VIDEO), acak(KOMEN_VIDEO)],
      viralLuar: viralLuar,
      viralIndo: viralIndo
    };
    of.video.unshift(vid);
    if (of.video.length > 40) of.video.length = 40;

    var beritaPenjara = '';
    if (viralIndo) {
      of.viralIndoCount = (of.viralIndoCount || 0) + 1;
      of.cibiranIndo = (of.cibiranIndo || 0) + 1;
      if (Math.random() < priv.risikoTangkap) {
        if (g.KK_DIRI && g.KK_DIRI.jalankanHukumanPenjara) {
          var rPj = g.KK_DIRI.jalankanHukumanPenjara(S, 3, 'Konten OnlyFans Viral di Indonesia (UU ITE & Pornografi)');
          beritaPenjara = ' 🚨 GAWAT! Kontenmu bocor & VIRAL di Indonesia (0,35%)! Netizen mencibir keras & identitasmu terbongkar — ' + (rPj && rPj.teks ? rPj.teks : 'kamu dijatuhi hukuman penjara 3 tahun!');
        } else {
          beritaPenjara = ' 🚨 GAWAT! Kontenmu bocor & viral di Indonesia (0,35%)! Masyarakat mencibir keras dan aparat sedang menyelidiki kasusmu.';
        }
      } else {
        beritaPenjara = ' ⚠️ Kontenmu sempat viral di medsos Indonesia (0,35%) & menuai cibiran netizen, tapi untung mode ' + priv.nama + ' menyelamatkan identitas aslimu dari aparat!';
      }
    }

    return {
      ok: true,
      video: vid,
      partner: pt,
      privasi: priv,
      tema: tema,
      viralLuar: viralLuar,
      viralIndo: viralIndo,
      teks: '🎬 Video "' + vid.judul + '" tayang! ' + baseViews.toLocaleString('id-ID') + ' tayang · ❤️ ' + likes.toLocaleString('id-ID') + ' · 💬 ' + comments + ' · +' + subBaru + ' subscriber baru (+' + usd(pemasukanUsd) + ' / ' + rp(pemasukanUsd * KURS_USD) + ').' +
        (viralLuar ? ' 🌍🔥 VIRAL DI LUAR NEGERI! Subscriber bulanan melonjak drastis!' : '') + beritaPenjara
    };
  }

  /* ---------- LIVE VIDEO STREAMING & LIVE CHAT PENONTON ---------- */
  function mulaiLive(S) {
    var of = siapkan(S);
    if (!of.aktif) return 'Aktifkan akun OnlyFans terlebih dahulu.';
    if (!semuaPasanganSetuju(S)) return 'Dapatkan izin pasanganmu dulu sampai 100% setuju sebelum Live Video.';
    if (of.live && of.live.aktif) return 'Kamu sedang Live Video sekarang!';
    var awalView = Math.max(18, Math.round((of.subscribers || 12) * (0.45 + Math.random() * 0.65)));
    of.live = {
      aktif: true,
      viewers: awalView,
      peakViewers: awalView,
      likes: Math.round(awalView * 2.4),
      tipUsd: 0,
      subBaru: 0,
      ronde: 0,
      chat: [
        { user: 'system', msg: '🔴 LIVE dimulai! Penonton dari luar negeri mulai bergabung...', tip: 0 },
        acak(CHAT_PENONTON),
        acak(CHAT_PENONTON)
      ]
    };
    return { ok: true, teks: '🔴 LIVE Video OnlyFans dimulai! ' + awalView + ' penonton langsung masuk ke ruang live.' };
  }

  function interaksiLive(S, aksi) {
    var of = siapkan(S), lv = of.live;
    if (!lv || !lv.aktif) return 'Tidak sedang Live Video.';
    var priv = cariPrivasi(of.privasi);
    lv.ronde = (lv.ronde || 0) + 1;
    var multAksi = aksi === 'pose' ? 1.45 : aksi === 'vip' ? 1.65 : 1.15;
    var deltaV = Math.round((12 + Math.random() * 45) * multAksi * priv.multSub);
    if (Math.random() < 0.42) deltaV = Math.round(deltaV * 2.1); /* lonjakan penonton internasional */
    lv.viewers = Math.max(15, lv.viewers + deltaV);
    lv.peakViewers = Math.max(lv.peakViewers || 0, lv.viewers);
    lv.likes += Math.round(lv.viewers * (0.8 + Math.random() * 1.4));
    var subAdd = Math.max(1, Math.round((deltaV / 14) * priv.multSub));
    lv.subBaru += subAdd;
    of.subscribers = (of.subscribers || 0) + subAdd;

    var pesanBaru = [];
    var nMsg = 2 + Math.floor(Math.random() * 2);
    var tipRonde = 0;
    for (var i = 0; i < nMsg; i++) {
      var c = Object.assign({}, acak(CHAT_PENONTON));
      if (aksi === 'vip' && c.tip === 0 && Math.random() < 0.65) c.tip = [10, 20, 35, 50][Math.floor(Math.random() * 4)];
      if (c.tip > 0) tipRonde += c.tip;
      pesanBaru.push(c);
    }
    var hostMsg = aksi === 'pose' ? '✨ Kamu melakukan pose spesial di bawah ring light!' : aksi === 'vip' ? '💎 Kamu membacakan & mengabulkan request VIP penonton!' : '👋 Kamu menyapa hangat semua penonton di live chat!';
    lv.chat.push({ user: '@' + (of.username || 'host'), msg: hostMsg, tip: 0, isHost: true });
    pesanBaru.forEach(function (m) { lv.chat.push(m); });
    if (lv.chat.length > 24) lv.chat = lv.chat.slice(lv.chat.length - 24);
    var netTip = Math.round(tipRonde * 0.80 * 100) / 100;
    var netSub = Math.round(subAdd * of.hargaSubUsd * 0.80 * 100) / 100;
    lv.tipUsd = Math.round(((lv.tipUsd || 0) + netTip) * 100) / 100;
    of.saldoUsd = Math.round(((of.saldoUsd || 0) + netTip + netSub) * 100) / 100;
    if (S.diri) S.diri.stamina = Math.max(0, (S.diri.stamina || 50) - 4);
    return { ok: true, teks: '🔴 Live makin ramai (' + lv.viewers + ' penonton)! +' + subAdd + ' sub baru' + (netTip > 0 ? (' + Tip ' + usd(netTip)) : '') + '.' };
  }

  function akhiriLive(S) {
    var of = siapkan(S), lv = of.live;
    if (!lv || !lv.aktif) return 'Tidak sedang Live Video.';
    var ringkas = { peak: lv.peakViewers || lv.viewers, likes: lv.likes, tipUsd: lv.tipUsd || 0, subBaru: lv.subBaru || 0 };
    /* Simpan rekaman siaran live ke koleksi video juga! */
    of.video.unshift({
      id: 'live_' + Date.now(),
      judul: '🔴 Rekaman Live Stream (' + ringkas.peak + ' Penonton)',
      temaId: 'glamour',
      ikon: '🔴',
      warna: ['#991b1b', '#ec4899'],
      durasi: (Math.max(10, (lv.ronde || 1) * 12)) + ':00',
      privasi: of.privasi,
      privasiLabel: cariPrivasi(of.privasi).nama,
      partnerNama: 'Live Solo',
      hari: S.hari || 0,
      views: ringkas.peak * 6,
      likes: ringkas.likes,
      comments: lv.chat.length * 4,
      komentarTop: lv.chat.filter(function (c) { return !c.isHost && c.user !== 'system'; }).slice(-2).map(function (c) { return c.user + ': ' + c.msg; }),
      viralLuar: ringkas.peak >= 220,
      viralIndo: false
    });
    if (of.video.length > 40) of.video.length = 40;
    of.live = null;
    return { ok: true, teks: '🏁 Live Video selesai! Puncak ' + ringkas.peak + ' penonton · ❤️ ' + ringkas.likes + ' · +' + ringkas.subBaru + ' subscriber · Tip bersih ' + usd(ringkas.tipUsd) + ' masuk Saldo Kreator.' };
  }

  function tarikSaldo(S) {
    var of = siapkan(S);
    if ((of.saldoUsd || 0) < 1) return 'Saldo kreator minimal $1.00 untuk ditarik.';
    var usdTarik = of.saldoUsd;
    var idr = Math.round(usdTarik * KURS_USD);
    of.saldoUsd = 0;
    of.totalPendapatanRp = (of.totalPendapatanRp || 0) + idr;
    if (g.KK_UANG && g.KK_UANG.tambahBank) g.KK_UANG.tambahBank(S, idr, 'Pencairan Pendapatan Kreator OnlyFans (' + usd(usdTarik) + ')');
    else if (S.bank) S.bank.saldo = (S.bank.saldo || 0) + idr;
    return { ok: true, teks: '💸 Cair! ' + usd(usdTarik) + ' (' + rp(idr) + ') dari langganan penonton & tips masuk ke rekening bank!' };
  }

  /* P257: Perpanjangan langganan bulanan otomatis setiap hari ke-30 (pemasukan murni dari pelanggan aktif!) */
  function cekLanggananHarian(S) {
    var of = siapkan(S);
    if (!of.aktif || (of.subscribers || 0) <= 0) return null;
    /* Setiap hari sebagian kecil pelanggan memperpanjang paket bulanannya (1/30 dari basis subscriber aktif) */
    if (of.hariBayarSubTerakhir === S.hari) return null;
    of.hariBayarSubTerakhir = S.hari || 0;
    var churn = Math.floor((of.subscribers || 0) * 0.012); /* 1.2% alami berhenti jika jarang upload */
    if (of.video.length && (S.hari - of.video[0].hari) > 7) of.subscribers = Math.max(5, of.subscribers - Math.max(1, churn));
    var renewCount = Math.max(1, Math.round((of.subscribers || 0) / 30));
    var earnUsd = Math.round(renewCount * (of.hargaSubUsd || 12) * 0.80 * 100) / 100;
    of.saldoUsd = Math.round(((of.saldoUsd || 0) + earnUsd) * 100) / 100;
    return earnUsd >= 5 ? ('💙 Langganan penonton OnlyFans hari ini: +' + usd(earnUsd) + ' (' + rp(earnUsd * KURS_USD) + ') dari ' + of.subscribers.toLocaleString('id-ID') + ' subscriber aktif.') : null;
  }

  g.KK_ONLYFANS = {
    KURS_USD: KURS_USD, PRIVASI: PRIVASI, TEMA_VIDEO: TEMA_VIDEO, PARTNER_FREELANCE: PARTNER_FREELANCE,
    siapkan: siapkan, pasanganPemain: pasanganPemain, statusIzin: statusIzin, semuaPasanganSetuju: semuaPasanganSetuju,
    daftarAkun: daftarAkun, aturHargaSub: aturHargaSub, aturPrivasi: aturPrivasi,
    bicarakanIzinPasangan: bicarakanIzinPasangan, ajakPasanganPartner: ajakPasanganPartner,
    daftarPartnerTersedia: daftarPartnerTersedia, buatKontenVideo: buatKontenVideo,
    mulaiLive: mulaiLive, interaksiLive: interaksiLive, akhiriLive: akhiriLive,
    tarikSaldo: tarikSaldo, cekLanggananHarian: cekLanggananHarian,
    cariPrivasi: cariPrivasi, cariTema: cariTema
  };
})(window);
