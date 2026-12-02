/* suara.js — lagu tema orisinal (3 suasana: pagi, jam buka, malam) & efek suara dengan Web Audio API.
   Tanpa berkas audio luar; langsung disintesis secara musikal dan bisa dimatikan di menu Atur. */
(function (g) {
  'use strict';
  var KUNCI = 'kk_suara_v1';
  var ctx = null, masterMusik = null, masterEfek = null, masterLim = null;
  var VOL_MUSIK = 2.88, VOL_EFEK = 1.40; /* 400% volume dari setelan sebelumnya, dilindungi limiter anti-pecah */
  var setelan = { musik: true, efek: true };
  var suasanaAktif = 'pagi';
  var timerMusik = null, langkah = 0, sudahInteraksi = false;

  try {
    var simpanan = JSON.parse(localStorage.getItem(KUNCI) || 'null');
    if (simpanan && typeof simpanan === 'object') {
      if (typeof simpanan.musik === 'boolean') setelan.musik = simpanan.musik;
      if (typeof simpanan.efek === 'boolean') setelan.efek = simpanan.efek;
    }
  } catch (e) {}

  function simpanSetelan() {
    try { localStorage.setItem(KUNCI, JSON.stringify(setelan)); } catch (e) {}
  }

  function pastikanCtx() {
    if (!ctx) {
      var AC = g.AudioContext || g.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      masterLim = ctx.createDynamicsCompressor ? ctx.createDynamicsCompressor() : null;
      if (masterLim) {
        masterLim.threshold.value = -3;
        masterLim.knee.value = 6;
        masterLim.ratio.value = 12;
        masterLim.attack.value = 0.003;
        masterLim.release.value = 0.15;
        masterLim.connect(ctx.destination);
      }
      var tujuanOut = masterLim || ctx.destination;
      masterMusik = ctx.createGain();
      /* volume game dinaikkan 400% (musik 0.72 -> 2.88, efek 0.35 -> 1.40) + limiter jernih */
      masterMusik.gain.value = setelan.musik ? VOL_MUSIK : 0;
      masterMusik.connect(tujuanOut);
      masterEfek = ctx.createGain();
      masterEfek.gain.value = setelan.efek ? VOL_EFEK : 0;
      masterEfek.connect(tujuanOut);
    }
    if (ctx.state === 'suspended') {
      try { ctx.resume(); } catch (e) {}
    }
    return ctx;
  }

  function hz(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  /* Instrumen sintetis sederhana dengan amplop ADSR lembut */
  function mainNada(midi, durasi, warna, vol, tunda, tujuan) {
    if (!midi || !ctx) return;
    var t0 = ctx.currentTime + (tunda || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = warna || 'sine';
    osc.frequency.setValueAtTime(hz(midi), t0);

    var puncak = Math.max(0.001, vol || 0.25);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(puncak, t0 + 0.025);
    gain.gain.exponentialRampToValueAtTime(puncak * 0.45, t0 + Math.min(0.14, durasi * 0.45));
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + durasi);

    osc.connect(gain);
    gain.connect(tujuan || masterMusik);
    osc.start(t0);
    osc.stop(t0 + durasi + 0.03);
  }

  /* Perkusi shaker / rim halus untuk suasana kedai buka */
  function mainKetukan(jenis, vol, tunda) {
    if (!ctx) return;
    var t0 = ctx.currentTime + (tunda || 0);
    if (jenis === 'kick') {
      var osc = ctx.createOscillator(), gKick = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(115, t0);
      osc.frequency.exponentialRampToValueAtTime(42, t0 + 0.11);
      gKick.gain.setValueAtTime(vol || 0.22, t0);
      gKick.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.13);
      osc.connect(gKick); gKick.connect(masterMusik);
      osc.start(t0); osc.stop(t0 + 0.15);
    } else if (jenis === 'rim') {
      var osc2 = ctx.createOscillator(), gRim = ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(620, t0);
      osc2.frequency.exponentialRampToValueAtTime(240, t0 + 0.035);
      gRim.gain.setValueAtTime(vol || 0.09, t0);
      gRim.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.045);
      osc2.connect(gRim); gRim.connect(masterMusik);
      osc2.start(t0); osc2.stop(t0 + 0.055);
    }
  }

  /* Komposisi 3 suasana lagu tema orisinal Kopi Kontainer (siklus 32 ketuk) */
  var TEMA = {
    /* PAGI: akustik/kalimba hangat & cerah menyambut matahari terbit (C - Fmaj7 - Am7 - G6) */
    pagi: {
      tempoMs: 360,
      akor: [
        [60, 64, 67, 71], [65, 69, 72, 76], [57, 64, 69, 72], [55, 62, 67, 71]
      ],
      bas: [48, 0, 55, 0, 48, 0, 52, 0, 53, 0, 60, 0, 53, 0, 57, 0, 45, 0, 52, 0, 45, 0, 48, 0, 43, 0, 50, 0, 43, 0, 47, 0],
      melodi: [
        72, 0, 74, 76, 79, 0, 76, 0,
        77, 0, 76, 74, 72, 0, 69, 0,
        72, 0, 76, 0, 81, 0, 79, 76,
        74, 0, 71, 74, 72, 0, 0, 0
      ]
    },
    /* JAM BUKA: bossa nova / lo-fi kedai kopi yang semangat & ramah (Dm9 - G13 - Cmaj9 - A7) */
    buka: {
      tempoMs: 240,
      akor: [
        [62, 65, 69, 72], [55, 62, 65, 71], [60, 64, 67, 71], [57, 61, 64, 69]
      ],
      bas: [50, 0, 0, 50, 57, 0, 50, 0, 43, 0, 0, 43, 50, 0, 43, 0, 48, 0, 0, 48, 55, 0, 48, 0, 45, 0, 0, 45, 52, 0, 49, 0],
      melodi: [
        74, 77, 0, 81, 0, 79, 77, 74,
        71, 0, 74, 79, 0, 76, 74, 0,
        72, 76, 0, 79, 0, 83, 81, 79,
        76, 0, 73, 76, 81, 0, 79, 0
      ]
    },
    /* MALAM (19.00–05.59): backsound penenang ambient Rhodes + pad lembut & lonceng malam pelan */
    malam: {
      tempoMs: 540,
      akor: [
        [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 67], [60, 64, 67, 71]
      ],
      bas: [45, 0, 0, 0, 0, 0, 52, 0, 41, 0, 0, 0, 0, 0, 48, 0, 43, 0, 0, 0, 0, 0, 50, 0, 48, 0, 0, 0, 0, 0, 52, 0],
      melodi: [
        69, 0, 0, 72, 0, 0, 71, 0,
        69, 0, 0, 65, 0, 0, 0, 0,
        67, 0, 0, 71, 0, 0, 72, 0,
        74, 0, 0, 72, 0, 0, 0, 0
      ]
    },
    /* RAMADAN (P249): feel mendalam, syahdu & hangat (Maqam Hijaz + pad oud + rebana halus) */
    ramadan: {
      tempoMs: 370,
      akor: [
        [62, 66, 69], [63, 67, 70], [67, 70, 74], [62, 66, 69]
      ],
      bas: [50, 0, 0, 57, 50, 0, 0, 0, 51, 0, 0, 58, 51, 0, 0, 0, 55, 0, 0, 62, 55, 0, 0, 0, 50, 0, 0, 57, 50, 0, 0, 0],
      melodi: [
        74, 0, 75, 78, 79, 0, 78, 75,
        74, 0, 72, 74, 75, 0, 0, 0,
        79, 0, 81, 82, 81, 79, 78, 75,
        74, 75, 78, 75, 74, 0, 0, 0
      ]
    },
    /* TAKBIRAN: Gema Takbir & Bedug Idulfitri */
    takbiran: {
      tempoMs: 300,
      akor: [
        [62, 65, 69], [62, 65, 69], [67, 70, 74], [62, 65, 69]
      ],
      bas: [50, 50, 0, 50, 57, 0, 50, 0, 50, 50, 0, 50, 53, 0, 50, 0, 55, 55, 0, 55, 58, 0, 55, 0, 50, 0, 57, 50, 50, 0, 0, 0],
      melodi: [
        74, 74, 77, 74, 0, 74, 74, 77,
        74, 0, 74, 77, 81, 79, 77, 0,
        79, 81, 82, 81, 79, 77, 76, 77,
        79, 77, 76, 74, 74, 0, 0, 0
      ]
    },
    /* IDULFITRI: Hangat, meriah silaturahmi & kemenangan (gambus cerah + marawis) */
    idulfitri: {
      tempoMs: 280,
      akor: [
        [62, 66, 69, 74], [67, 71, 74, 79], [69, 73, 76, 81], [62, 66, 69, 74]
      ],
      bas: [50, 0, 57, 0, 50, 0, 54, 0, 55, 0, 62, 0, 55, 0, 59, 0, 57, 0, 64, 0, 57, 0, 61, 0, 50, 0, 57, 50, 50, 0, 0, 0],
      melodi: [
        74, 78, 81, 0, 81, 79, 78, 76,
        79, 78, 74, 0, 74, 76, 78, 0,
        81, 83, 86, 0, 85, 83, 81, 79,
        78, 76, 74, 76, 74, 0, 0, 0
      ]
    },
    /* IDULADHA: Khidmat, agung & damai dengan ketukan bedug tenang */
    iduladha: {
      tempoMs: 350,
      akor: [
        [62, 65, 69], [65, 69, 72], [67, 70, 74], [62, 65, 69]
      ],
      bas: [50, 0, 0, 57, 50, 0, 53, 0, 53, 0, 0, 60, 53, 0, 57, 0, 55, 0, 0, 62, 55, 0, 58, 0, 50, 0, 57, 0, 50, 0, 0, 0],
      melodi: [
        74, 0, 77, 76, 74, 0, 72, 0,
        77, 0, 81, 79, 77, 0, 0, 0,
        79, 0, 82, 81, 79, 77, 76, 0,
        74, 0, 76, 74, 74, 0, 0, 0
      ]
    },
    /* TAHUN BARU ISLAM (1 Muharram): Shalawat lembut, tenang & penuh harapan */
    tahun_baru_islam: {
      tempoMs: 400,
      akor: [
        [60, 64, 67], [65, 69, 72], [62, 65, 69], [55, 59, 62]
      ],
      bas: [48, 0, 0, 55, 48, 0, 0, 0, 53, 0, 0, 60, 53, 0, 0, 0, 50, 0, 0, 57, 50, 0, 0, 0, 43, 0, 0, 50, 43, 0, 0, 0],
      melodi: [
        72, 0, 74, 76, 79, 0, 76, 0,
        77, 0, 76, 74, 72, 0, 0, 0,
        74, 0, 77, 76, 74, 0, 72, 0,
        71, 0, 74, 72, 72, 0, 0, 0
      ]
    },
    /* IMLEK (Chinatown Autentik): Tangga nada Pentatonik Cina (C-D-E-G-A) · Petikan Guzheng + Gong */
    imlek: {
      tempoMs: 285,
      akor: [
        [60, 64, 67, 72], [62, 67, 69, 74], [57, 60, 64, 69], [55, 60, 62, 67]
      ],
      bas: [48, 0, 55, 0, 48, 0, 52, 0, 50, 0, 57, 0, 50, 0, 55, 0, 45, 0, 52, 0, 45, 0, 48, 0, 43, 0, 50, 0, 48, 0, 0, 0],
      melodi: [
        79, 81, 84, 0, 81, 79, 76, 74,
        72, 74, 76, 79, 74, 0, 0, 0,
        76, 79, 81, 0, 79, 76, 74, 72,
        74, 76, 74, 72, 72, 0, 0, 0
      ]
    },
    /* CAP GO MEH (Parade Barongsai & Naga Chinatown): Pentatonik cepat + tabuhan tambur Barongsai & simbal */
    cap_go_meh: {
      tempoMs: 225,
      akor: [
        [60, 67, 72], [62, 69, 74], [64, 69, 76], [67, 72, 79]
      ],
      bas: [48, 0, 48, 55, 48, 0, 55, 0, 50, 0, 50, 57, 50, 0, 57, 0, 52, 0, 52, 57, 52, 0, 55, 0, 48, 55, 48, 55, 48, 0, 55, 0],
      melodi: [
        84, 81, 79, 81, 84, 0, 79, 76,
        74, 76, 79, 81, 79, 0, 76, 0,
        81, 84, 86, 84, 81, 79, 76, 74,
        76, 79, 81, 79, 84, 0, 0, 0
      ]
    },
    /* NATAL (23–31 Des): Hangat, damai, lonceng celesta Natal & harmoni penuh kasih */
    natal: {
      tempoMs: 340,
      akor: [
        [60, 64, 67, 72], [65, 69, 72, 77], [62, 67, 71, 74], [60, 64, 67, 72]
      ],
      bas: [48, 0, 0, 55, 48, 0, 52, 0, 53, 0, 0, 60, 53, 0, 57, 0, 55, 0, 0, 62, 55, 0, 59, 0, 48, 0, 55, 0, 48, 0, 0, 0],
      melodi: [
        76, 76, 76, 0, 76, 76, 76, 0,
        76, 79, 72, 74, 76, 0, 0, 0,
        77, 77, 77, 77, 77, 76, 76, 0,
        74, 74, 76, 74, 79, 0, 72, 0
      ]
    },
    /* TAHUN BARU (1–7 Jan): Semarak, optimis & meriah menyambut lembaran baru */
    tahun_baru: {
      tempoMs: 255,
      akor: [
        [60, 64, 67, 71], [67, 71, 74, 79], [69, 72, 76, 81], [65, 69, 72, 77]
      ],
      bas: [48, 0, 55, 48, 0, 55, 48, 0, 55, 0, 62, 55, 0, 62, 55, 0, 57, 0, 64, 57, 0, 64, 57, 0, 53, 0, 60, 53, 55, 0, 55, 0],
      melodi: [
        79, 0, 76, 79, 84, 0, 83, 79,
        83, 0, 79, 83, 86, 0, 84, 83,
        81, 0, 79, 81, 84, 0, 81, 79,
        77, 79, 81, 83, 84, 0, 0, 0
      ]
    }
  };

  function detakMusik() {
    if (!setelan.musik || !sudahInteraksi) return;
    if (!pastikanCtx()) return;
    var t = TEMA[suasanaAktif] || TEMA.pagi;
    var i = langkah % 32;
    var idxAkor = Math.floor(i / 8) % t.akor.length;
    var akor = t.akor[idxAkor];
    var durKetuk = t.tempoMs / 1000;

    /* Akor & perkusi pengiring khusus tiap suasana/event */
    if (suasanaAktif === 'pagi') {
      var nadaArp = akor[i % akor.length];
      mainNada(nadaArp, durKetuk * 1.6, 'triangle', 0.14, 0);
    } else if (suasanaAktif === 'buka') {
      if (i % 8 === 0 || i % 8 === 3 || i % 8 === 6) {
        for (var a = 0; a < akor.length; a++) mainNada(akor[a], durKetuk * 1.3, 'triangle', 0.11, a * 0.012);
      }
      if (i % 4 === 0) mainKetukan('kick', 0.18, 0);
      if (i % 8 === 2 || i % 8 === 5 || i % 8 === 7) mainKetukan('rim', 0.09, 0);
    } else if (suasanaAktif === 'ramadan' || suasanaAktif === 'iduladha' || suasanaAktif === 'tahun_baru_islam') {
      /* Pad mendalam + petikan oud & rebana lembut */
      if (i % 8 === 0) {
        for (var rm = 0; rm < akor.length; rm++) mainNada(akor[rm], durKetuk * 5.2, 'sine', 0.12, rm * 0.025);
      } else if (i % 4 === 2) {
        mainNada(akor[i % akor.length], durKetuk * 1.5, 'triangle', 0.10, 0);
      }
      if (i % 8 === 0 || i % 8 === 5) mainKetukan('kick', 0.16, 0);
      if (i % 8 === 3 || i % 8 === 7) mainKetukan('rim', 0.07, 0);
    } else if (suasanaAktif === 'takbiran' || suasanaAktif === 'idulfitri') {
      /* Tabuhan bedug & marawis meriah */
      if (i % 4 === 0) {
        for (var tk = 0; tk < akor.length; tk++) mainNada(akor[tk], durKetuk * 2.4, 'triangle', 0.13, tk * 0.015);
      }
      if (i % 4 === 0 || i % 8 === 1 || i % 8 === 6) mainKetukan('kick', suasanaAktif === 'takbiran' ? 0.28 : 0.21, 0);
      if (i % 2 === 1) mainKetukan('rim', 0.10, 0);
    } else if (suasanaAktif === 'imlek' || suasanaAktif === 'cap_go_meh') {
      /* Petikan Guzheng cepat + aksen Gong Chinatown + tambur Barongsai saat Cap Go Meh */
      mainNada(akor[i % akor.length] + (i % 2 === 0 ? 0 : 12), durKetuk * 1.25, 'triangle', 0.12, 0);
      if (i % 16 === 0) {
        /* Suara gong resonan hangat */
        mainNada(48, durKetuk * 6.0, 'sine', 0.20, 0);
        mainNada(55, durKetuk * 4.5, 'triangle', 0.09, 0.02);
      }
      if (suasanaAktif === 'cap_go_meh') {
        if (i % 4 === 0 || i % 8 === 2 || i % 8 === 6) mainKetukan('kick', 0.26, 0);
        if (i % 2 === 1) mainKetukan('rim', 0.13, 0);
      } else {
        if (i % 8 === 0) mainKetukan('kick', 0.14, 0);
        if (i % 8 === 4) mainKetukan('rim', 0.08, 0);
      }
    } else if (suasanaAktif === 'natal') {
      /* Celesta lonceng Natal hangat + pad lembut */
      if (i % 8 === 0) {
        for (var nt = 0; nt < akor.length; nt++) mainNada(akor[nt], durKetuk * 5.0, 'sine', 0.11, nt * 0.02);
      }
      if (i % 4 === 0 || i % 4 === 2) mainNada(akor[(i / 2) % akor.length] + 12, durKetuk * 1.6, 'sine', 0.08, 0.01);
    } else if (suasanaAktif === 'tahun_baru') {
      /* Semarak Tahun Baru: akor cerah + beat ringan + kilau bell */
      if (i % 4 === 0) {
        for (var tb = 0; tb < akor.length; tb++) mainNada(akor[tb], durKetuk * 2.0, 'triangle', 0.12, tb * 0.01);
      }
      if (i % 4 === 0) mainKetukan('kick', 0.20, 0);
      if (i % 4 === 2) mainKetukan('rim', 0.10, 0);
      if (i % 8 === 6) mainNada(akor[akor.length - 1] + 12, durKetuk * 1.5, 'sine', 0.09, 0);
    } else {
      /* MALAM PENENANG (19.00–05.59): pad Rhodes super lembut & menenangkan */
      if (i % 8 === 0) {
        for (var m = 0; m < akor.length; m++) {
          mainNada(akor[m], durKetuk * 7.2, 'sine', 0.10, m * 0.04);
        }
      } else if (i % 8 === 4) {
        mainNada(akor[1] + 12, durKetuk * 3.0, 'sine', 0.055, 0);
      }
    }

    /* Bas */
    var nadaBas = t.bas[i];
    if (nadaBas) {
      mainNada(nadaBas, durKetuk * (suasanaAktif === 'malam' ? 4.2 : 1.8), 'sine', suasanaAktif === 'malam' ? 0.14 : (suasanaAktif === 'buka' || suasanaAktif === 'cap_go_meh' ? 0.23 : 0.19), 0);
    }

    /* Melodi utama */
    var nadaMel = t.melodi[i];
    if (nadaMel) {
      var warnaMel = (suasanaAktif === 'buka' || suasanaAktif === 'imlek' || suasanaAktif === 'cap_go_meh' || suasanaAktif === 'idulfitri') ? 'triangle' : 'sine';
      var volMel = suasanaAktif === 'malam' ? 0.11 : (suasanaAktif === 'buka' || suasanaAktif === 'cap_go_meh' ? 0.2 : 0.17);
      mainNada(nadaMel, durKetuk * (suasanaAktif === 'malam' ? 2.6 : 1.85), warnaMel, volMel, 0.01);
      if (suasanaAktif === 'pagi' || suasanaAktif === 'natal' || suasanaAktif === 'tahun_baru') {
        mainNada(nadaMel + 12, durKetuk * 0.85, 'sine', 0.06, 0.015);
      }
    }

    langkah = (langkah + 1) % 32;
    timerMusik = setTimeout(detakMusik, t.tempoMs);
  }

  function mulaiLoop() {
    if (timerMusik) { clearTimeout(timerMusik); timerMusik = null; }
    if (setelan.musik && sudahInteraksi) {
      detakMusik();
    }
  }

  /* Ganti suasana otomatis dari main.js: 'pagi' | 'buka' | 'malam' */
  function suasana(nama) {
    if (!TEMA[nama] || nama === suasanaAktif) return;
    suasanaAktif = nama;
    langkah = 0;
    if (setelan.musik && sudahInteraksi) mulaiLoop();
  }

  /* Efek suara tindakan di dalam game */
  function bunyi(jenis) {
    if (!setelan.efek) return;
    if (!pastikanCtx()) return;
    if (jenis === 'tap') {
      mainNada(76, 0.06, 'sine', 0.16, 0, masterEfek);
    } else if (jenis === 'racik') {
      mainNada(67, 0.08, 'triangle', 0.18, 0, masterEfek);
      mainNada(72, 0.1, 'triangle', 0.18, 0.05, masterEfek);
    } else if (jenis === 'bayar' || jenis === 'saji') {
      /* Suara kasir / lonceng transaksi masuk */
      mainNada(79, 0.11, 'triangle', 0.25, 0, masterEfek);
      mainNada(84, 0.24, 'sine', 0.28, 0.08, masterEfek);
    } else if (jenis === 'beli') {
      mainNada(72, 0.09, 'triangle', 0.22, 0, masterEfek);
      mainNada(76, 0.11, 'triangle', 0.22, 0.07, masterEfek);
      mainNada(79, 0.18, 'sine', 0.24, 0.14, masterEfek);
    } else if (jenis === 'buka') {
      /* Lonceng pintu kedai buka */
      mainNada(72, 0.14, 'triangle', 0.22, 0, masterEfek);
      mainNada(76, 0.14, 'triangle', 0.22, 0.09, masterEfek);
      mainNada(79, 0.16, 'triangle', 0.24, 0.18, masterEfek);
      mainNada(84, 0.32, 'sine', 0.26, 0.27, masterEfek);
    } else if (jenis === 'tutup') {
      mainNada(79, 0.15, 'sine', 0.2, 0, masterEfek);
      mainNada(76, 0.15, 'sine', 0.2, 0.11, masterEfek);
      mainNada(72, 0.3, 'triangle', 0.22, 0.22, masterEfek);
    } else if (jenis === 'pesan') {
      mainNada(81, 0.1, 'sine', 0.22, 0, masterEfek);
      mainNada(88, 0.18, 'sine', 0.22, 0.09, masterEfek);
    } else if (jenis === 'salah') {
      mainNada(52, 0.12, 'sawtooth', 0.14, 0, masterEfek);
      mainNada(48, 0.18, 'sawtooth', 0.14, 0.09, masterEfek);
    } else if (jenis === 'motor' || jenis === 'gas') {
      /* Suara tarikan gas mesin motor/skutik realistis (sawtooth + lowpass filter) */
      var tM = ctx.currentTime;
      var oscM = ctx.createOscillator(), flt = ctx.createBiquadFilter(), gM = ctx.createGain();
      oscM.type = 'sawtooth';
      oscM.frequency.setValueAtTime(68, tM);
      oscM.frequency.exponentialRampToValueAtTime(148, tM + 0.22);
      oscM.frequency.exponentialRampToValueAtTime(102, tM + 0.48);
      flt.type = 'lowpass'; flt.frequency.setValueAtTime(340, tM);
      gM.gain.setValueAtTime(0.001, tM);
      gM.gain.linearRampToValueAtTime(0.24, tM + 0.06);
      gM.gain.exponentialRampToValueAtTime(0.001, tM + 0.52);
      oscM.connect(flt); flt.connect(gM); gM.connect(masterEfek);
      oscM.start(tM); oscM.stop(tM + 0.55);
    } else if (jenis === 'klakson') {
      /* Klakson motor Indonesia "tin-tin!" */
      [0, 0.14].forEach(function (dl) {
        mainNada(69, 0.09, 'square', 0.11, dl, masterEfek);
        mainNada(73, 0.09, 'triangle', 0.12, dl, masterEfek);
      });
    } else if (jenis === 'order') {
      /* Notifikasi order ojol masuk */
      mainNada(79, 0.1, 'triangle', 0.28, 0, masterEfek);
      mainNada(84, 0.1, 'triangle', 0.28, 0.09, masterEfek);
      mainNada(88, 0.22, 'sine', 0.30, 0.18, masterEfek);
    } else if (jenis === 'makan') {
      /* Suara makan & minum segar */
      mainNada(64, 0.06, 'triangle', 0.16, 0, masterEfek);
      mainNada(71, 0.07, 'sine', 0.18, 0.09, masterEfek);
      mainNada(76, 0.11, 'sine', 0.16, 0.18, masterEfek);
    } else if (jenis === 'tidur') {
      /* Lonceng pengantar tidur lembut */
      mainNada(76, 0.28, 'sine', 0.18, 0, masterEfek);
      mainNada(72, 0.32, 'sine', 0.16, 0.2, masterEfek);
      mainNada(67, 0.45, 'sine', 0.15, 0.42, masterEfek);
    } else if (jenis === 'cas') {
      /* Suara colok charger / power bank */
      mainNada(72, 0.08, 'sine', 0.2, 0, masterEfek);
      mainNada(79, 0.18, 'sine', 0.24, 0.08, masterEfek);
    } else if (jenis === 'hb' || jenis === 'foreplay' || jenis === 'ciuman') {
      /* Suasana romantis lembut: detak jantung halus + petikan akor hangat */
      var tH = ctx.currentTime;
      [0, 0.26].forEach(function (dl, idx) {
        var oH = ctx.createOscillator(), gH = ctx.createGain();
        oH.type = 'sine';
        oH.frequency.setValueAtTime(idx ? 58 : 70, tH + dl);
        oH.frequency.exponentialRampToValueAtTime(36, tH + dl + 0.12);
        gH.gain.setValueAtTime(0.001, tH + dl);
        gH.gain.linearRampToValueAtTime(0.26, tH + dl + 0.02);
        gH.gain.exponentialRampToValueAtTime(0.001, tH + dl + 0.15);
        oH.connect(gH); gH.connect(masterEfek);
        oH.start(tH + dl); oH.stop(tH + dl + 0.17);
      });
      var akorR = jenis === 'ciuman' ? [69, 73, 76] : [65, 69, 72, 76];
      akorR.forEach(function (nd, idx) { mainNada(nd, 0.48, 'sine', 0.13, 0.05 + idx * 0.08, masterEfek); });
    } else if (jenis === 'olahraga') {
      /* Semangat olahraga / jogging */
      mainNada(74, 0.08, 'triangle', 0.2, 0, masterEfek);
      mainNada(79, 0.09, 'triangle', 0.22, 0.08, masterEfek);
      mainNada(83, 0.16, 'sine', 0.22, 0.16, masterEfek);
    } else if (jenis === 'adzan') {
      /* Alunan murrotal/adzan singkat maqam Hijaz ("Allaaaaaaaah..." lalu fade out halus ~2,8 detik) */
      var tA = ctx.currentTime;
      var o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), fA = ctx.createBiquadFilter(), gA = ctx.createGain();
      o1.type = 'sawtooth'; o2.type = 'triangle';
      /* D4 -> Eb4 -> F#4 (cengkok lembut) -> fade out */
      o1.frequency.setValueAtTime(293.66, tA);
      o1.frequency.linearRampToValueAtTime(311.13, tA + 0.35);
      o1.frequency.linearRampToValueAtTime(369.99, tA + 0.85);
      o1.frequency.linearRampToValueAtTime(392.00, tA + 1.35);
      o1.frequency.linearRampToValueAtTime(369.99, tA + 1.85);
      o1.frequency.linearRampToValueAtTime(311.13, tA + 2.35);
      o2.frequency.setValueAtTime(587.33, tA);
      o2.frequency.linearRampToValueAtTime(622.25, tA + 0.35);
      o2.frequency.linearRampToValueAtTime(739.99, tA + 0.85);
      o2.frequency.linearRampToValueAtTime(783.99, tA + 1.35);
      o2.frequency.linearRampToValueAtTime(739.99, tA + 1.85);
      o2.frequency.linearRampToValueAtTime(622.25, tA + 2.35);
      fA.type = 'bandpass'; fA.frequency.setValueAtTime(760, tA); fA.Q.value = 2.6;
      gA.gain.setValueAtTime(0.001, tA);
      gA.gain.linearRampToValueAtTime(0.28, tA + 0.35);
      gA.gain.setValueAtTime(0.26, tA + 1.55);
      gA.gain.exponentialRampToValueAtTime(0.0008, tA + 2.85);
      o1.connect(fA); o2.connect(fA); fA.connect(gA); gA.connect(masterEfek);
      o1.start(tA); o2.start(tA); o1.stop(tA + 2.9); o2.stop(tA + 2.9);
    } else if (jenis === 'sahur') {
      /* Bedug & kentongan bangunin sahur: "dug-dug-dug tek-tek-tek!" */
      var tS = ctx.currentTime;
      [0, 0.24, 0.48, 0.92, 1.16].forEach(function (dl) {
        var ob = ctx.createOscillator(), gb = ctx.createGain();
        ob.type = 'sine';
        ob.frequency.setValueAtTime(118, tS + dl);
        ob.frequency.exponentialRampToValueAtTime(44, tS + dl + 0.14);
        gb.gain.setValueAtTime(0.32, tS + dl);
        gb.gain.exponentialRampToValueAtTime(0.001, tS + dl + 0.18);
        ob.connect(gb); gb.connect(masterEfek);
        ob.start(tS + dl); ob.stop(tS + dl + 0.2);
      });
      [0.64, 0.76, 1.34, 1.46, 1.58].forEach(function (dl) {
        mainNada(86, 0.05, 'triangle', 0.22, dl, masterEfek);
      });
    } else if (jenis === 'ibadah') {
      /* Alunan tenang penuh syukur setelah selesai ibadah */
      [62, 66, 69, 74].forEach(function (nd, idx) { mainNada(nd, 0.45, 'sine', 0.16, idx * 0.09, masterEfek); });
    } else if (jenis === 'meriah') {
      /* Kembang api / perayaan Tahun Baru & Natal */
      [72, 76, 79, 84, 88].forEach(function (nd, idx) { mainNada(nd, 0.25, 'triangle', 0.2, idx * 0.06, masterEfek); });
    } else if (jenis === 'petir') {
      /* Sambaran petir realistis: Crack frekuensi tinggi + Dentuman Sub-Bass + Gemuruh bergelombang (2.6s) */
      var tP = ctx.currentTime;
      var durPetir = 2.6;
      var srP = ctx.sampleRate;
      var lenP = Math.floor(srP * durPetir);
      var bufP = ctx.createBuffer(1, lenP, srP);
      var datP = bufP.getChannelData(0);
      var b0 = 0, b1 = 0, b2 = 0;
      for (var ip = 0; ip < lenP; ip++) {
        var tp = ip / srP;
        var wn = Math.random() * 2 - 1;
        b0 = 0.99 * b0 + wn * 0.08;
        b1 = 0.96 * b1 + wn * 0.14;
        b2 = 0.85 * b2 + wn * 0.35;
        var crackEnv = tp < 0.06 ? Math.pow(1 - tp / 0.06, 1.5) * 1.15 : 0;
        var boomEnv = tp < 0.45 ? Math.sin((tp / 0.45) * Math.PI) * 0.95 : 0;
        var roll1 = (tp > 0.25 && tp < 1.35) ? Math.sin(((tp - 0.25) / 1.1) * Math.PI) * 0.72 * (0.65 + 0.35 * Math.sin(tp * 19)) : 0;
        var roll2 = (tp > 0.9 && tp < 2.55) ? Math.pow(1 - (tp - 0.9) / 1.65, 1.6) * 0.52 * (0.6 + 0.4 * Math.sin(tp * 11.5)) : 0;
        datP[ip] = (wn * crackEnv) + ((b0 + b1 + b2) * (boomEnv + roll1 + roll2));
      }
      var srcP = ctx.createBufferSource();
      srcP.buffer = bufP;
      var fltP = ctx.createBiquadFilter();
      fltP.type = 'lowpass';
      fltP.frequency.setValueAtTime(3200, tP);
      fltP.frequency.exponentialRampToValueAtTime(420, tP + 0.14);
      fltP.frequency.exponentialRampToValueAtTime(130, tP + 0.95);
      fltP.frequency.exponentialRampToValueAtTime(55, tP + 2.5);
      var gP = ctx.createGain();
      gP.gain.setValueAtTime(0.48, tP);
      gP.gain.exponentialRampToValueAtTime(0.008, tP + 2.58);
      srcP.connect(fltP); fltP.connect(gP); gP.connect(masterEfek);
      srcP.start(tP); srcP.stop(tP + durPetir);
      var subO = ctx.createOscillator(), subG = ctx.createGain();
      subO.type = 'sine';
      subO.frequency.setValueAtTime(68, tP);
      subO.frequency.exponentialRampToValueAtTime(24, tP + 0.55);
      subG.gain.setValueAtTime(0.38, tP);
      subG.gain.exponentialRampToValueAtTime(0.004, tP + 0.58);
      subO.connect(subG); subG.connect(masterEfek);
      subO.start(tP); subO.stop(tP + 0.6);
    } else if (jenis === 'gemuruh') {
      /* Gemuruh langit jauh saat cuaca mendung berpetir (1.9s) */
      var tG = ctx.currentTime;
      var durG = 1.9;
      var srG = ctx.sampleRate;
      var lenG = Math.floor(srG * durG);
      var bufG = ctx.createBuffer(1, lenG, srG);
      var datG = bufG.getChannelData(0);
      var gb0 = 0, gb1 = 0;
      for (var ig = 0; ig < lenG; ig++) {
        var tg = ig / srG;
        var wng = Math.random() * 2 - 1;
        gb0 = 0.985 * gb0 + wng * 0.11;
        gb1 = 0.92 * gb1 + wng * 0.22;
        var envG = Math.sin(Math.min(1, tg / durG) * Math.PI) * (0.65 + 0.35 * Math.sin(tg * 13.5));
        datG[ig] = (gb0 + gb1) * envG;
      }
      var srcG = ctx.createBufferSource();
      srcG.buffer = bufG;
      var fltG = ctx.createBiquadFilter();
      fltG.type = 'lowpass';
      fltG.frequency.setValueAtTime(155, tG);
      fltG.frequency.exponentialRampToValueAtTime(48, tG + 1.85);
      var gGm = ctx.createGain();
      gGm.gain.setValueAtTime(0.26, tG);
      gGm.gain.exponentialRampToValueAtTime(0.006, tG + 1.88);
      srcG.connect(fltG); fltG.connect(gGm); gGm.connect(masterEfek);
      srcG.start(tG); srcG.stop(tG + durG);
    }
  }

  function aturMusik(nyala) {
    setelan.musik = !!nyala;
    simpanSetelan();
    pastikanCtx();
    if (masterMusik && ctx) {
      masterMusik.gain.setValueAtTime(setelan.musik ? VOL_MUSIK : 0, ctx.currentTime);
    }
    if (setelan.musik) {
      sudahInteraksi = true;
      mulaiLoop();
    } else if (timerMusik) {
      clearTimeout(timerMusik);
      timerMusik = null;
    }
    return setelan.musik;
  }

  function aturEfek(nyala) {
    setelan.efek = !!nyala;
    simpanSetelan();
    pastikanCtx();
    if (masterEfek && ctx) {
      masterEfek.gain.setValueAtTime(setelan.efek ? VOL_EFEK : 0, ctx.currentTime);
    }
    if (setelan.efek) bunyi('tap');
    return setelan.efek;
  }

  function aktifkanSaatSentuh() {
    if (sudahInteraksi) return;
    sudahInteraksi = true;
    pastikanCtx();
    if (setelan.musik) mulaiLoop();
  }

  ['pointerdown', 'click', 'keydown'].forEach(function (ev) {
    g.addEventListener(ev, aktifkanSaatSentuh, { passive: true });
  });

  g.KK_SUARA = {
    suasana: suasana,
    bunyi: bunyi,
    aturMusik: aturMusik,
    aturEfek: aturEfek,
    musikOn: function () { return setelan.musik; },
    efekOn: function () { return setelan.efek; },
    suasanaAktif: function () { return suasanaAktif; }
  };
})(window);
