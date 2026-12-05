/* suara.js — lagu tema orisinal (3 suasana: pagi, jam buka, malam) & efek suara dengan Web Audio API.
   Tanpa berkas audio luar; langsung disintesis secara musikal dan bisa dimatikan di menu Atur. */
(function (g) {
  'use strict';
  var KUNCI = 'kk_suara_v1';
  var ctx = null, masterMusik = null, masterEfek = null, masterLim = null;
  var VOL_MUSIK = 0.44, VOL_EFEK = 1.65; /* Musik latar hangat seimbang agar SFX kendaraan, alam & UI terdengar jernih */
  var setelan = { musik: true, efek: true };
  var suasanaAktif = 'pagi';
  var timerMusik = null, langkah = 0, sudahInteraksi = false;
  var _duckUntil = 0;

  function duckMusik(durSec) {
    if (!ctx || !masterMusik || !setelan.musik) return;
    var tNow = ctx.currentTime;
    var dur = Math.max(0.25, durSec || 0.8);
    if (tNow + dur <= _duckUntil) return;
    _duckUntil = tNow + dur;
    try {
      masterMusik.gain.cancelScheduledValues(tNow);
      masterMusik.gain.setTargetAtTime(VOL_MUSIK * 0.34, tNow, 0.04);
      masterMusik.gain.setTargetAtTime(VOL_MUSIK, tNow + dur * 0.65, 0.25);
    } catch (e) {}
  }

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
        masterLim.threshold.value = -6;
        masterLim.knee.value = 12;
        masterLim.ratio.value = 4;
        masterLim.attack.value = 0.005;
        masterLim.release.value = 0.18;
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

  /* ---------- P252 (Poin 1, 2 & 3): Mesin Kendaraan Realistis, Cuaca, Lalu Lintas, Petir Nyata & SFX Karakter ---------- */
  var _bufWhite = null, _bufPink = null, _bufBrown = null;
  function pastikanNoiseBuf() {
    if (!ctx) return;
    if (_bufWhite && _bufPink && _bufBrown) return;
    var sr = ctx.sampleRate, len = sr * 3;
    _bufWhite = ctx.createBuffer(1, len, sr);
    _bufPink = ctx.createBuffer(1, len, sr);
    _bufBrown = ctx.createBuffer(1, len, sr);
    var dw = _bufWhite.getChannelData(0), dp = _bufPink.getChannelData(0), db = _bufBrown.getChannelData(0);
    var p0 = 0, p1 = 0, p2 = 0, p3 = 0, p4 = 0, p5 = 0, p6 = 0, br = 0;
    for (var i = 0; i < len; i++) {
      var w = Math.random() * 2 - 1;
      dw[i] = w;
      /* Paul Kellet pink noise filter */
      p0 = 0.99886 * p0 + w * 0.0555179;
      p1 = 0.99332 * p1 + w * 0.0750759;
      p2 = 0.96900 * p2 + w * 0.1538520;
      p3 = 0.86650 * p3 + w * 0.3104856;
      p4 = 0.55000 * p4 + w * 0.5329522;
      p5 = -0.7616 * p5 - w * 0.0168980;
      dp[i] = (p0 + p1 + p2 + p3 + p4 + p5 + p6 + w * 0.5362) * 0.11;
      p6 = w * 0.115926;
      br = (br + 0.024 * w) / 1.024;
      db[i] = Math.max(-1, Math.min(1, br * 3.6));
    }
  }

  /* Generator efek suara noise pendek dengan filter */
  function mainNoise(bufJenis, dur, fltType, freq0, freq1, q, vol, tunda, attack) {
    if (!ctx || !masterEfek) return;
    pastikanNoiseBuf();
    var buf = bufJenis === 'white' ? _bufWhite : bufJenis === 'brown' ? _bufBrown : _bufPink;
    var t0 = ctx.currentTime + (tunda || 0);
    var src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    var flt = ctx.createBiquadFilter();
    flt.type = fltType || 'bandpass';
    flt.Q.value = q || 1.0;
    flt.frequency.setValueAtTime(Math.max(25, freq0 || 600), t0);
    if (freq1 && freq1 !== freq0) flt.frequency.exponentialRampToValueAtTime(Math.max(25, freq1), t0 + dur);
    var gn = ctx.createGain();
    var atk = Math.min(dur * 0.4, attack != null ? attack : 0.012);
    gn.gain.setValueAtTime(0.0001, t0);
    gn.gain.linearRampToValueAtTime(Math.max(0.001, vol || 0.2), t0 + atk);
    gn.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(flt); flt.connect(gn); gn.connect(masterEfek);
    src.start(t0, Math.random() * 1.8);
    src.stop(t0 + dur + 0.04);
  }

  /* 1. Suara lubang jalan, suspensi & getaran bak/box truk atau mobil di jalan rusak/tanah */
  function bunyiLubang(tipe, berat, tanah) {
    if (!setelan.efek || !sudahInteraksi || !pastikanCtx()) return;
    var b = Math.max(0.35, Math.min(1.4, berat || 0.8));
    var isTruk = tipe === 'truk' || tipe === 'pikap';
    var isCar = tipe === 'mobil' || isTruk;
    /* Hentakan ban & suspensi (gedubuk realistis) */
    mainNoise('brown', 0.14 + (isTruk ? 0.06 : 0), 'lowpass', isTruk ? 145 : isCar ? 175 : 220, 48, 1.4, 0.30 * b, 0, 0.005);
    mainNoise('pink', 0.09, 'bandpass', isTruk ? 110 : 150, 75, 1.8, 0.20 * b, 0.015, 0.004);
    if (tanah) {
      /* Kerikil & tanah laterit menghantam spakbor/kolong */
      mainNoise('white', 0.16, 'bandpass', 1850, 920, 1.2, 0.11 * b, 0.01, 0.01);
      mainNoise('pink', 0.18, 'bandpass', 620, 340, 1.0, 0.12 * b, 0.03, 0.015);
    }
    if (isTruk) {
      /* Getaran logam & bak/box truk/pikap: "klotak-gluduk-klak!" */
      mainNoise('white', 0.07, 'bandpass', 420, 260, 4.2, 0.18 * b, 0.025, 0.004);
      mainNoise('white', 0.09, 'bandpass', 980, 560, 5.0, 0.13 * b, 0.075, 0.004);
      mainNoise('pink', 0.11, 'bandpass', 240, 160, 2.8, 0.20 * b, 0.12, 0.006);
    } else if (isCar) {
      /* Dentuman kaki-kaki & bodi mobil di lubang */
      mainNoise('pink', 0.08, 'bandpass', 310, 180, 2.5, 0.14 * b, 0.04, 0.005);
    } else {
      /* Bunyi shock motor + bodi plastik bergetar */
      mainNoise('white', 0.055, 'bandpass', 720, 420, 3.2, 0.09 * b, 0.02, 0.004);
    }
  }

  /* 2. Sintesis Mesin Kendaraan Realistis (Pulse-Combustion + Knalpot + Ban/Ombak) */
  var _eng = null, _engLastLubang = 0;
  function buatKurvaKnalpot() {
    var n = 256, curve = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      var x = (i * 2) / n - 1;
      curve[i] = Math.tanh(x * 2.4 + 0.18 * x * x);
    }
    return curve;
  }
  function pastikanMesinNodes() {
    if (_eng || !ctx || !masterEfek) return _eng;
    pastikanNoiseBuf();
    var osc1 = ctx.createOscillator(), osc2 = ctx.createOscillator(), oscSub = ctx.createOscillator();
    var lfo = ctx.createOscillator(), lfoG = ctx.createGain();
    var shaper = ctx.createWaveShaper();
    shaper.curve = buatKurvaKnalpot();
    shaper.oversample = '2x';
    var flt = ctx.createBiquadFilter(), flt2 = ctx.createBiquadFilter();
    var gEng = ctx.createGain();
    osc1.type = 'sawtooth'; osc2.type = 'triangle'; oscSub.type = 'sine';
    lfo.type = 'sine'; lfo.frequency.value = 14; lfoG.gain.value = 0;
    flt.type = 'lowpass'; flt.frequency.value = 260; flt.Q.value = 1.4;
    flt2.type = 'bandpass'; flt2.frequency.value = 540; flt2.Q.value = 1.1;
    gEng.gain.value = 0.0001;

    var gO1 = ctx.createGain(), gO2 = ctx.createGain(), gSub = ctx.createGain();
    gO1.gain.value = 0.45; gO2.gain.value = 0.30; gSub.gain.value = 0.55;
    osc1.connect(gO1); osc2.connect(gO2); oscSub.connect(gSub);
    gO1.connect(shaper); gO2.connect(shaper); gSub.connect(flt);
    shaper.connect(flt);
    shaper.connect(flt2);
    var gF2 = ctx.createGain(); gF2.gain.value = 0.18;
    flt2.connect(gF2); gF2.connect(gEng);
    flt.connect(gEng);
    lfo.connect(lfoG); lfoG.connect(gEng.gain);
    gEng.connect(masterEfek);

    /* Layer napas knalpot & udara mesin (brown noise beresonansi — bikin suara motor/kapal terasa hidup!) */
    var exhSrc = ctx.createBufferSource(); exhSrc.buffer = _bufBrown; exhSrc.loop = true;
    var exhFlt = ctx.createBiquadFilter(); exhFlt.type = 'bandpass'; exhFlt.frequency.value = 220; exhFlt.Q.value = 1.8;
    var gExh = ctx.createGain(); gExh.gain.value = 0.0001;
    exhSrc.connect(exhFlt); exhFlt.connect(gExh); gExh.connect(masterEfek);

    /* Noise ban / gesekan aspal, tanah, atau belahan ombak haluan kapal */
    var tireSrc = ctx.createBufferSource(); tireSrc.buffer = _bufPink; tireSrc.loop = true;
    var tireFlt = ctx.createBiquadFilter(); tireFlt.type = 'bandpass'; tireFlt.frequency.value = 340; tireFlt.Q.value = 0.7;
    var gTire = ctx.createGain(); gTire.gain.value = 0.0001;
    tireSrc.connect(tireFlt); tireFlt.connect(gTire); gTire.connect(masterEfek);

    osc1.start(); osc2.start(); oscSub.start(); lfo.start(); exhSrc.start(); tireSrc.start();
    _eng = { osc1: osc1, osc2: osc2, oscSub: oscSub, lfo: lfo, lfoG: lfoG, flt: flt, flt2: flt2, gF2: gF2, gEng: gEng, gO1: gO1, gO2: gO2, gSub: gSub, exhFlt: exhFlt, gExh: gExh, tireFlt: tireFlt, gTire: gTire, tipe: '' };
    return _eng;
  }

  var _lastMesinMs = 0, _engMuted = true;
  function mesinUpdate(st) {
    if (!sudahInteraksi || !ctx || !setelan.efek || document.hidden) {
      if (_eng && ctx && !_engMuted) {
        _engMuted = true;
        _eng.gEng.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
        _eng.gExh.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
        _eng.gTire.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
      }
      return;
    }
    var nowMsM = Date.now();
    if (nowMsM - _lastMesinMs < 80) return;
    _lastMesinMs = nowMsM;
    var e = pastikanMesinNodes();
    if (!e) return;
    var tNow = ctx.currentTime;
    if (!st || !st.aktif) {
      if (!_engMuted) {
        _engMuted = true;
        e.gEng.gain.setTargetAtTime(0.0001, tNow, 0.12);
        e.gExh.gain.setTargetAtTime(0.0001, tNow, 0.12);
        e.gTire.gain.setTargetAtTime(0.0001, tNow, 0.12);
      }
      return;
    }
    _engMuted = false;
    var tipe = st.tipe || 'motor4t';
    var kmh = Math.max(0, Number(st.kmh) || 0);
    var kondisi = st.kondisi || 'mulus';
    /* Profil mode: standby (<2), santai (2-32), normal (32-62), ngebut (>62) */
    var ngebut = kmh > 62, santai = kmh > 2 && kmh <= 32, standby = kmh <= 2;
    /* Simulasi pindah gigi realistis agar RPM naik-turun alami saat berakselerasi */
    var gearMod = kmh < 20 ? kmh / 20 : kmh < 42 ? 0.35 + (kmh - 20) / 34 : kmh < 72 ? 0.45 + (kmh - 42) / 50 : 0.65 + Math.min(1, (kmh - 72) / 65) * 0.45;
    var f1 = 55, f2 = 110, fSub = 28, cut = 260, cut2 = 520, f2Gain = 0.16, vol = 0.055, lfoHz = 12, lfoAmt = 0.006;
    var exhFreq = 220, exhVol = 0.04;

    if (tipe === 'kapal') {
      /* Kapal Express / Feri: mesin diesel laut ganda berat, berirama rendah & derau air haluan */
      f1 = standby ? 26 : (30 + Math.min(1, kmh / 65) * 18);
      f2 = f1 * 1.98; fSub = f1 * 0.5;
      cut = standby ? 130 : (175 + Math.min(1, kmh / 65) * 110);
      cut2 = 340 + Math.min(1, kmh / 65) * 200;
      f2Gain = 0.16;
      vol = standby ? 0.075 : 0.125;
      lfoHz = standby ? 6.5 : (9.5 + Math.min(1, kmh / 65) * 5.5);
      lfoAmt = vol * 0.28;
      exhFreq = standby ? 140 : 210;
      exhVol = standby ? 0.05 : 0.11;
    } else if (tipe === 'motor2t') {
      /* 2-tak (F1ZR / Satria 2T / RX-King): suara kering nyaring khas "treng-teng-teng!" */
      f1 = standby ? 54 : (74 + gearMod * 114 + (ngebut ? 26 : 0));
      f2 = f1 * 2.02; fSub = f1 * 0.5;
      cut = standby ? 460 : (640 + gearMod * 880);
      cut2 = standby ? 920 : (1120 + gearMod * 1200);
      f2Gain = 0.34;
      vol = standby ? 0.055 : santai ? 0.088 : ngebut ? 0.135 : 0.11;
      lfoHz = standby ? 18 : (25 + gearMod * 38);
      lfoAmt = vol * 0.32;
      exhFreq = standby ? 320 : (480 + gearMod * 420);
      exhVol = standby ? 0.035 : (0.07 + gearMod * 0.05);
    } else if (tipe === 'motorEv') {
      /* Motor listrik: senyap saat standby, mendenging halus saat jalan */
      f1 = standby ? 120 : (240 + kmh * 6.5);
      f2 = f1 * 1.5; fSub = f1 * 0.5;
      cut = 1400; cut2 = 1800; f2Gain = 0.06;
      vol = standby ? 0.0001 : (0.025 + Math.min(0.05, kmh * 0.00065));
      lfoHz = 6; lfoAmt = 0;
      exhFreq = 600; exhVol = standby ? 0.0001 : 0.015;
    } else if (tipe === 'truk' || tipe === 'pikap') {
      /* Truk Diesel / Pikap Niaga: suara diesel berat, bass tebal & ketukan mesin kuat */
      f1 = standby ? 32 : (38 + gearMod * 48 + (ngebut ? 12 : 0));
      f2 = f1 * 1.98; fSub = f1 * 0.5;
      cut = standby ? 165 : (210 + gearMod * 260);
      cut2 = standby ? 520 : (640 + gearMod * 420);
      f2Gain = 0.24;
      vol = standby ? 0.08 : santai ? 0.11 : ngebut ? 0.145 : 0.125;
      lfoHz = standby ? 9.5 : (13 + gearMod * 18);
      lfoAmt = vol * 0.30;
      exhFreq = 160 + gearMod * 140;
      exhVol = standby ? 0.045 : 0.085;
    } else if (tipe === 'mobil') {
      /* Mobil penumpang (MPV/SUV/Sedan): mesin halus, hangat & stabil */
      f1 = standby ? 38 : (46 + gearMod * 64 + (ngebut ? 22 : 0));
      f2 = f1 * 2.0; fSub = f1 * 0.5;
      cut = standby ? 150 : (210 + gearMod * 360);
      cut2 = 420 + gearMod * 340;
      f2Gain = 0.12;
      vol = standby ? 0.042 : santai ? 0.068 : ngebut ? 0.105 : 0.085;
      lfoHz = standby ? 11 : (16 + gearMod * 22);
      lfoAmt = vol * 0.12;
      exhFreq = 180 + gearMod * 160;
      exhVol = standby ? 0.025 : 0.055;
    } else {
      /* Motor 4-tak matic/sport standar */
      f1 = standby ? 46 : (58 + gearMod * 84 + (ngebut ? 24 : 0));
      f2 = f1 * 2.0; fSub = f1 * 0.5;
      cut = standby ? 240 : (340 + gearMod * 520);
      cut2 = 580 + gearMod * 480;
      f2Gain = 0.20;
      vol = standby ? 0.052 : santai ? 0.082 : ngebut ? 0.128 : 0.105;
      lfoHz = standby ? 13 : (19 + gearMod * 26);
      lfoAmt = vol * 0.20;
      exhFreq = standby ? 210 : (290 + gearMod * 280);
      exhVol = standby ? 0.032 : (0.065 + gearMod * 0.04);
    }

    e.osc1.frequency.setTargetAtTime(f1, tNow, 0.08);
    e.osc2.frequency.setTargetAtTime(f2, tNow, 0.08);
    e.oscSub.frequency.setTargetAtTime(fSub, tNow, 0.08);
    e.flt.frequency.setTargetAtTime(cut, tNow, 0.09);
    e.flt2.frequency.setTargetAtTime(cut2, tNow, 0.09);
    e.gF2.gain.setTargetAtTime(f2Gain, tNow, 0.09);
    e.lfo.frequency.setTargetAtTime(lfoHz, tNow, 0.08);
    e.lfoG.gain.setTargetAtTime(lfoAmt, tNow, 0.08);
    e.gEng.gain.setTargetAtTime(vol, tNow, 0.10);
    e.exhFlt.frequency.setTargetAtTime(exhFreq, tNow, 0.10);
    e.gExh.gain.setTargetAtTime(exhVol, tNow, 0.10);

    /* Gesekan ban di aspal / tanah / basah atau belahan air haluan kapal */
    var isTanah = kondisi === 'tanah';
    var isRusak = kondisi === 'rusak' || kondisi === 'bergelombang';
    var tireVol = standby ? 0.0001 : tipe === 'kapal' ? Math.min(0.14, 0.04 + (kmh / 60) * 0.09) : Math.min(0.12, (kmh / 100) * (isTanah ? 0.13 : isRusak ? 0.095 : 0.07) + (st.hujan > 0 ? 0.035 : 0));
    var tireFreq = tipe === 'kapal' ? (680 + kmh * 8) : isTanah ? (520 + kmh * 6) : (st.hujan > 0 ? 850 + kmh * 9 : 260 + kmh * 4.5);
    e.tireFlt.frequency.setTargetAtTime(tireFreq, tNow, 0.12);
    e.gTire.gain.setTargetAtTime(tireVol, tNow, 0.12);

    /* Trigger realistis suara lubang jalan & getaran bak/box saat melaju di jalan rusak/bergelombang/tanah */
    var nowMs = Date.now();
    if (tipe !== 'kapal' && kmh > 6 && (isRusak || isTanah)) {
      var intervalMs = kondisi === 'tanah' ? Math.max(420, 1450 - kmh * 16) : kondisi === 'rusak' ? Math.max(520, 1700 - kmh * 17) : Math.max(1150, 2900 - kmh * 20);
      if (nowMs - _engLastLubang >= intervalMs) {
        _engLastLubang = nowMs + Math.floor(Math.random() * 480);
        bunyiLubang(tipe, (kondisi === 'rusak' || kondisi === 'tanah' ? 0.95 : 0.55) * Math.min(1.25, 0.55 + kmh / 55), isTanah);
      }
    }
  }

  /* 3. Ambient Lingkungan Kontinyu: Hujan, Angin, Lalu Lintas, Keramaian Kota/Kedai & Ombak Laut */
  var _amb = null, _lastPassMs = 0, _lastHornMs = 0, _lastChatterMs = 0;
  function pastikanAmbNodes() {
    if (_amb || !ctx || !masterEfek) return _amb;
    pastikanNoiseBuf();
    /* Layer Hujan (pink high + brown low) */
    var rHi = ctx.createBufferSource(); rHi.buffer = _bufPink; rHi.loop = true;
    var rHiF = ctx.createBiquadFilter(); rHiF.type = 'bandpass'; rHiF.frequency.value = 2600; rHiF.Q.value = 0.55;
    var rLo = ctx.createBufferSource(); rLo.buffer = _bufBrown; rLo.loop = true;
    var rLoF = ctx.createBiquadFilter(); rLoF.type = 'lowpass'; rLoF.frequency.value = 620;
    var gRain = ctx.createGain(); gRain.gain.value = 0.0001;
    rHi.connect(rHiF); rHiF.connect(gRain);
    rLo.connect(rLoF); rLoF.connect(gRain);
    gRain.connect(masterEfek);

    /* Layer Angin Kencang (bandpass pink noise + slow gust LFO) */
    var wSrc = ctx.createBufferSource(); wSrc.buffer = _bufPink; wSrc.loop = true;
    var wFlt = ctx.createBiquadFilter(); wFlt.type = 'bandpass'; wFlt.frequency.value = 420; wFlt.Q.value = 2.8;
    var wLfo = ctx.createOscillator(), wLfoG = ctx.createGain();
    wLfo.type = 'sine'; wLfo.frequency.value = 0.22; wLfoG.gain.value = 180;
    wLfo.connect(wLfoG); wLfoG.connect(wFlt.frequency);
    var gWind = ctx.createGain(); gWind.gain.value = 0.0001;
    wSrc.connect(wFlt); wFlt.connect(gWind); gWind.connect(masterEfek);

    /* Layer Lalu Lintas Jauh */
    var trSrc = ctx.createBufferSource(); trSrc.buffer = _bufBrown; trSrc.loop = true;
    var trFlt = ctx.createBiquadFilter(); trFlt.type = 'bandpass'; trFlt.frequency.value = 240; trFlt.Q.value = 0.65;
    var gTraf = ctx.createGain(); gTraf.gain.value = 0.0001;
    trSrc.connect(trFlt); trFlt.connect(gTraf); gTraf.connect(masterEfek);

    /* Layer Keramaian (murmur obrolan kedai/pasar/kota dengan formant bandpass 520-1200Hz) */
    var crSrc = ctx.createBufferSource(); crSrc.buffer = _bufPink; crSrc.loop = true;
    var crFlt = ctx.createBiquadFilter(); crFlt.type = 'bandpass'; crFlt.frequency.value = 780; crFlt.Q.value = 1.1;
    var crLfo = ctx.createOscillator(), crLfoG = ctx.createGain();
    crLfo.type = 'sine'; crLfo.frequency.value = 0.45; crLfoG.gain.value = 210;
    crLfo.connect(crLfoG); crLfoG.connect(crFlt.frequency);
    var gCrowd = ctx.createGain(); gCrowd.gain.value = 0.0001;
    crSrc.connect(crFlt); crFlt.connect(gCrowd); gCrowd.connect(masterEfek);

    /* Layer Ombak Laut (gelombang pantai & kapal berlayar) */
    var seaSrc = ctx.createBufferSource(); seaSrc.buffer = _bufBrown; seaSrc.loop = true;
    var seaFlt = ctx.createBiquadFilter(); seaFlt.type = 'lowpass'; seaFlt.frequency.value = 420;
    var seaLfo = ctx.createOscillator(), seaLfoG = ctx.createGain();
    seaLfo.type = 'sine'; seaLfo.frequency.value = 0.14; seaLfoG.gain.value = 260;
    seaLfo.connect(seaLfoG); seaLfoG.connect(seaFlt.frequency);
    var gSea = ctx.createGain(); gSea.gain.value = 0.0001;
    seaSrc.connect(seaFlt); seaFlt.connect(gSea); gSea.connect(masterEfek);

    rHi.start(); rLo.start(); wSrc.start(); wLfo.start(); trSrc.start(); crSrc.start(); crLfo.start(); seaSrc.start(); seaLfo.start();
    _amb = { rHiF: rHiF, rLoF: rLoF, gRain: gRain, wFlt: wFlt, gWind: gWind, gTraf: gTraf, gCrowd: gCrowd, gSea: gSea };
    return _amb;
  }

  var _lastAmbMs = 0, _ambMuted = true;
  function lingkunganUpdate(st) {
    if (!sudahInteraksi || !ctx || !setelan.efek || document.hidden) {
      if (_amb && ctx && !_ambMuted) {
        _ambMuted = true;
        _amb.gRain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
        _amb.gWind.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
        _amb.gTraf.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
        _amb.gCrowd.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
        _amb.gSea.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
      }
      return;
    }
    var nowMs = Date.now();
    if (nowMs - _lastAmbMs < 110) return;
    _lastAmbMs = nowMs;
    _ambMuted = false;
    var a = pastikanAmbNodes();
    if (!a) return;
    var tNow = ctx.currentTime;
    st = st || {};
    var hj = Math.max(0, Number(st.hujan) || 0);
    var diRumah = !!st.diRumah;
    var angin = Math.max(0, Math.min(1, Number(st.angin) || 0));
    var lalu = Math.max(0, Math.min(1, Number(st.laluLintas) || 0));
    var ramai = Math.max(0, Math.min(1, Number(st.keramaian) || 0));
    var laut = Math.max(0, Math.min(1, Number(st.laut) || 0));

    var rainVol = hj <= 0 ? 0.0001 : (hj >= 2 ? 0.155 : 0.088) * (diRumah ? 0.42 : 1.0);
    a.rHiF.frequency.setTargetAtTime(diRumah ? 1250 : (hj >= 2 ? 2900 : 2200), tNow, 0.25);
    a.rLoF.frequency.setTargetAtTime(diRumah ? 360 : (hj >= 2 ? 780 : 520), tNow, 0.25);
    a.gRain.gain.setTargetAtTime(rainVol, tNow, 0.28);

    var windVol = angin <= 0.05 ? 0.0001 : (0.028 + angin * 0.115) * (diRumah ? 0.35 : 1.0);
    a.wFlt.frequency.setTargetAtTime(310 + angin * 340, tNow, 0.3);
    a.gWind.gain.setTargetAtTime(windVol, tNow, 0.25);

    var trafVol = lalu <= 0.05 ? 0.0001 : (0.032 + lalu * 0.065) * (diRumah ? 0.20 : 1.0);
    a.gTraf.gain.setTargetAtTime(trafVol, tNow, 0.3);

    var crowdVol = ramai <= 0.05 ? 0.0001 : (0.025 + ramai * 0.075) * (diRumah ? 0.15 : 1.0);
    a.gCrowd.gain.setTargetAtTime(crowdVol, tNow, 0.3);

    var seaVol = laut <= 0.05 ? 0.0001 : (0.04 + laut * 0.12) * (diRumah ? 0.3 : 1.0);
    a.gSea.gain.setTargetAtTime(seaVol, tNow, 0.35);

    /* Kendaraan melintas (Doppler whoosh), klakson jalan, & riuh obrolan singkat keramaian */
    var nowMs = Date.now();
    if (!diRumah && lalu >= 0.45 && laut < 0.5) {
      if (nowMs - _lastPassMs > 3800 + Math.random() * 4800) {
        _lastPassMs = nowMs;
        mainNoise('pink', 0.65, 'bandpass', 580 + Math.random() * 220, 175, 1.3, 0.095 * lalu, 0, 0.18);
      }
      if (nowMs - _lastHornMs > 10000 + Math.random() * 13000) {
        _lastHornMs = nowMs;
        var klTruk = Math.random() < 0.28;
        if (klTruk) {
          mainNada(50, 0.38, 'sawtooth', 0.06 * lalu, 0, masterEfek);
          mainNada(55, 0.38, 'sawtooth', 0.055 * lalu, 0, masterEfek);
        } else {
          mainNada(69, 0.09, 'triangle', 0.065 * lalu, 0, masterEfek);
          mainNada(73, 0.09, 'triangle', 0.06 * lalu, 0.13, masterEfek);
        }
      }
    }
    if (!diRumah && ramai >= 0.4 && nowMs - _lastChatterMs > 5200 + Math.random() * 6500) {
      _lastChatterMs = nowMs;
      /* Gelas/sendok kedai atau riuh orang sekitar */
      mainNada(86 + Math.floor(Math.random() * 6), 0.06, 'sine', 0.045 * ramai, 0, masterEfek);
      mainNada(91 + Math.floor(Math.random() * 5), 0.05, 'sine', 0.035 * ramai, 0.09, masterEfek);
    }
  }

  /* Efek suara tindakan di dalam game */
  function bunyi(jenis) {
    if (!setelan.efek) return;
    if (!pastikanCtx()) return;
    pastikanNoiseBuf();
    if (jenis === 'tap') {
      mainNada(76, 0.055, 'sine', 0.14, 0, masterEfek);
    } else if (jenis === 'racik') {
      mainNoise('pink', 0.12, 'bandpass', 1800, 900, 1.4, 0.12, 0, 0.01);
      mainNada(67, 0.07, 'triangle', 0.14, 0, masterEfek);
      mainNada(72, 0.09, 'triangle', 0.14, 0.05, masterEfek);
    } else if (jenis === 'bayar' || jenis === 'saji') {
      mainNada(79, 0.11, 'triangle', 0.25, 0, masterEfek);
      mainNada(84, 0.24, 'sine', 0.28, 0.08, masterEfek);
    } else if (jenis === 'beli') {
      mainNada(72, 0.09, 'triangle', 0.22, 0, masterEfek);
      mainNada(76, 0.11, 'triangle', 0.22, 0.07, masterEfek);
      mainNada(79, 0.18, 'sine', 0.24, 0.14, masterEfek);
    } else if (jenis === 'buka') {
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
      /* Starter elektrik + tarikan gas mesin motor realistis ("cek-cek-BRUUM!") */
      duckMusik(0.85);
      var tM = ctx.currentTime;
      mainNoise('white', 0.09, 'bandpass', 2200, 1200, 2.2, 0.16, 0, 0.005);
      mainNoise('brown', 0.55, 'bandpass', 210, 420, 1.5, 0.26, 0.06, 0.04);
      var oscM = ctx.createOscillator(), oscM2 = ctx.createOscillator(), flt = ctx.createBiquadFilter(), gM = ctx.createGain();
      oscM.type = 'sawtooth'; oscM2.type = 'triangle';
      oscM.frequency.setValueAtTime(52, tM + 0.05);
      oscM.frequency.exponentialRampToValueAtTime(148, tM + 0.26);
      oscM.frequency.exponentialRampToValueAtTime(86, tM + 0.62);
      oscM2.frequency.setValueAtTime(104, tM + 0.05);
      oscM2.frequency.exponentialRampToValueAtTime(296, tM + 0.26);
      oscM2.frequency.exponentialRampToValueAtTime(172, tM + 0.62);
      flt.type = 'lowpass'; flt.frequency.setValueAtTime(520, tM);
      gM.gain.setValueAtTime(0.001, tM + 0.04);
      gM.gain.linearRampToValueAtTime(0.28, tM + 0.10);
      gM.gain.exponentialRampToValueAtTime(0.001, tM + 0.64);
      oscM.connect(flt); oscM2.connect(flt); flt.connect(gM); gM.connect(masterEfek);
      oscM.start(tM + 0.04); oscM2.start(tM + 0.04); oscM.stop(tM + 0.66); oscM2.stop(tM + 0.66);
    } else if (jenis === 'kapal' || jenis === 'kapal_klakson') {
      /* Suara klakson kapal laut berat ("TUUUUT!") + deburan ombak haluan */
      duckMusik(1.8);
      var tKp = ctx.currentTime;
      [110, 146.8, 220].forEach(function (fk, idx) {
        var oK = ctx.createOscillator(), fK = ctx.createBiquadFilter(), gK = ctx.createGain();
        oK.type = idx === 0 ? 'sawtooth' : 'triangle';
        oK.frequency.setValueAtTime(fk, tKp);
        oK.frequency.linearRampToValueAtTime(fk * 0.98, tKp + 1.35);
        fK.type = 'lowpass'; fK.frequency.value = 620;
        gK.gain.setValueAtTime(0.001, tKp);
        gK.gain.linearRampToValueAtTime(idx === 0 ? 0.22 : 0.13, tKp + 0.12);
        gK.gain.setValueAtTime(idx === 0 ? 0.20 : 0.12, tKp + 1.05);
        gK.gain.exponentialRampToValueAtTime(0.0008, tKp + 1.45);
        oK.connect(fK); fK.connect(gK); gK.connect(masterEfek);
        oK.start(tKp); oK.stop(tKp + 1.5);
      });
      mainNoise('brown', 1.2, 'lowpass', 380, 180, 0.9, 0.22, 0.05, 0.15);
    } else if (jenis === 'mobil_start') {
      /* Suara starter & deruman mesin mobil halus */
      var tC = ctx.currentTime;
      var oC = ctx.createOscillator(), fC = ctx.createBiquadFilter(), gC = ctx.createGain();
      oC.type = 'sawtooth';
      oC.frequency.setValueAtTime(40, tC);
      oC.frequency.exponentialRampToValueAtTime(94, tC + 0.28);
      oC.frequency.exponentialRampToValueAtTime(54, tC + 0.68);
      fC.type = 'lowpass'; fC.frequency.setValueAtTime(240, tC);
      gC.gain.setValueAtTime(0.001, tC);
      gC.gain.linearRampToValueAtTime(0.22, tC + 0.08);
      gC.gain.exponentialRampToValueAtTime(0.001, tC + 0.72);
      oC.connect(fC); fC.connect(gC); gC.connect(masterEfek);
      oC.start(tC); oC.stop(tC + 0.75);
      mainNoise('pink', 0.22, 'bandpass', 620, 380, 1.5, 0.12, 0, 0.02);
    } else if (jenis === 'truk_start') {
      /* Suara starter truk diesel + rem angin (pssshh!) */
      var tT = ctx.currentTime;
      var oT = ctx.createOscillator(), fT = ctx.createBiquadFilter(), gT = ctx.createGain();
      oT.type = 'sawtooth';
      oT.frequency.setValueAtTime(30, tT);
      oT.frequency.exponentialRampToValueAtTime(64, tT + 0.35);
      oT.frequency.exponentialRampToValueAtTime(42, tT + 0.82);
      fT.type = 'lowpass'; fT.frequency.setValueAtTime(190, tT);
      gT.gain.setValueAtTime(0.001, tT);
      gT.gain.linearRampToValueAtTime(0.28, tT + 0.1);
      gT.gain.exponentialRampToValueAtTime(0.001, tT + 0.85);
      oT.connect(fT); fT.connect(gT); gT.connect(masterEfek);
      oT.start(tT); oT.stop(tT + 0.9);
      mainNoise('white', 0.28, 'highpass', 2200, 1400, 0.8, 0.14, 0.38, 0.02);
    } else if (jenis === 'lubang') {
      bunyiLubang('mobil', 0.9, false);
    } else if (jenis === 'klakson') {
      /* Klakson motor/mobil Indonesia "tin-tin!" */
      [0, 0.14].forEach(function (dl) {
        mainNada(69, 0.09, 'square', 0.11, dl, masterEfek);
        mainNada(73, 0.09, 'triangle', 0.12, dl, masterEfek);
      });
    } else if (jenis === 'order') {
      mainNada(79, 0.1, 'triangle', 0.28, 0, masterEfek);
      mainNada(84, 0.1, 'triangle', 0.28, 0.09, masterEfek);
      mainNada(88, 0.22, 'sine', 0.30, 0.18, masterEfek);
    } else if (jenis === 'makan') {
      /* Suara kunyahan renyah & sendok makan alami */
      [0, 0.16, 0.34].forEach(function (dl) {
        mainNoise('white', 0.065, 'bandpass', 1450 + Math.random() * 450, 720, 1.8, 0.14, dl, 0.006);
      });
      mainNada(88, 0.05, 'sine', 0.08, 0.06, masterEfek);
    } else if (jenis === 'minum') {
      /* Suara meneguk minuman: gluk-gluk-ahhh */
      [0, 0.22].forEach(function (dl) {
        var tDr = ctx.currentTime + dl;
        var oDr = ctx.createOscillator(), gDr = ctx.createGain();
        oDr.type = 'sine';
        oDr.frequency.setValueAtTime(240, tDr);
        oDr.frequency.exponentialRampToValueAtTime(520, tDr + 0.08);
        oDr.frequency.exponentialRampToValueAtTime(190, tDr + 0.15);
        gDr.gain.setValueAtTime(0.001, tDr);
        gDr.gain.linearRampToValueAtTime(0.18, tDr + 0.03);
        gDr.gain.exponentialRampToValueAtTime(0.001, tDr + 0.16);
        oDr.connect(gDr); gDr.connect(masterEfek);
        oDr.start(tDr); oDr.stop(tDr + 0.18);
      });
      mainNoise('pink', 0.26, 'bandpass', 1100, 650, 1.8, 0.09, 0.42, 0.04);
    } else if (jenis === 'mandi' || jenis === 'air') {
      /* Suara guyuran air / shower segar */
      mainNoise('white', 0.55, 'bandpass', 2400, 1500, 0.7, 0.16, 0, 0.05);
      mainNoise('pink', 0.48, 'bandpass', 950, 620, 0.9, 0.12, 0.08, 0.04);
    } else if (jenis === 'wc') {
      /* Suara siram air toilet */
      mainNoise('pink', 0.72, 'bandpass', 1400, 420, 0.8, 0.16, 0, 0.06);
      mainNoise('brown', 0.68, 'lowpass', 380, 160, 1.0, 0.14, 0.06, 0.06);
    } else if (jenis === 'tidur') {
      mainNada(76, 0.28, 'sine', 0.18, 0, masterEfek);
      mainNada(72, 0.32, 'sine', 0.16, 0.2, masterEfek);
      mainNada(67, 0.45, 'sine', 0.15, 0.42, masterEfek);
    } else if (jenis === 'cas') {
      mainNada(72, 0.08, 'sine', 0.2, 0, masterEfek);
      mainNada(79, 0.18, 'sine', 0.24, 0.08, masterEfek);
    } else if (jenis === 'ciuman') {
      /* P252 (Poin 2): Suara kecupan bibir alami ("muach" lembut + helaan napas hangat) */
      var tK = ctx.currentTime;
      [0, 0.34].forEach(function (dl) {
        /* Suction lip-pop realistis */
        mainNoise('white', 0.045, 'bandpass', 1600, 3200, 3.8, 0.22, dl, 0.004);
        var oK = ctx.createOscillator(), gK = ctx.createGain();
        oK.type = 'sine';
        oK.frequency.setValueAtTime(340, tK + dl);
        oK.frequency.exponentialRampToValueAtTime(1180, tK + dl + 0.045);
        gK.gain.setValueAtTime(0.001, tK + dl);
        gK.gain.linearRampToValueAtTime(0.16, tK + dl + 0.014);
        gK.gain.exponentialRampToValueAtTime(0.001, tK + dl + 0.055);
        oK.connect(gK); gK.connect(masterEfek);
        oK.start(tK + dl); oK.stop(tK + dl + 0.065);
        /* Hembusan napas lembut hangat */
        mainNoise('pink', 0.22, 'bandpass', 880, 560, 2.2, 0.10, dl + 0.05, 0.04);
      });
    } else if (jenis === 'foreplay') {
      /* P252 (Poin 2): Suara napas hangat pelan, gesekan lembut sprei, & kecupan halus */
      mainNoise('pink', 0.38, 'bandpass', 760, 520, 2.6, 0.12, 0, 0.08);
      mainNoise('white', 0.24, 'bandpass', 1450, 920, 1.4, 0.06, 0.18, 0.06);
      mainNoise('white', 0.04, 'bandpass', 1800, 3100, 3.6, 0.15, 0.42, 0.004);
      mainNoise('pink', 0.42, 'bandpass', 690, 460, 2.4, 0.13, 0.52, 0.09);
      /* Detak jantung hangat pelan */
      var tF = ctx.currentTime;
      [0.05, 0.28].forEach(function (dl, idx) {
        var oF = ctx.createOscillator(), gF = ctx.createGain();
        oF.type = 'sine'; oF.frequency.setValueAtTime(idx ? 54 : 66, tF + dl);
        oF.frequency.exponentialRampToValueAtTime(34, tF + dl + 0.11);
        gF.gain.setValueAtTime(0.001, tF + dl); gF.gain.linearRampToValueAtTime(0.18, tF + dl + 0.02); gF.gain.exponentialRampToValueAtTime(0.001, tF + dl + 0.13);
        oF.connect(gF); gF.connect(masterEfek); oF.start(tF + dl); oF.stop(tF + dl + 0.15);
      });
    } else if (jenis === 'hb') {
      /* P252 (Poin 2): Suara intim realistis — ritme napas hangat, derit kasur/sprei halus & detak jantung */
      var tH = ctx.currentTime;
      /* 2 siklus ritme napas hangat + desahan halus (formant voice-like filter) */
      [0, 0.85].forEach(function (dl, idx) {
        /* Tarik/hembus napas lembut */
        mainNoise('pink', 0.42, 'bandpass', idx ? 820 : 680, idx ? 520 : 440, 3.2, 0.14, dl, 0.08);
        /* Vokal desah halus bernada lembut (formant rendah-menengah) */
        var oV = ctx.createOscillator(), fV = ctx.createBiquadFilter(), gV = ctx.createGain();
        oV.type = 'triangle';
        oV.frequency.setValueAtTime(idx ? 295 : 235, tH + dl + 0.05);
        oV.frequency.linearRampToValueAtTime(idx ? 245 : 195, tH + dl + 0.36);
        fV.type = 'bandpass'; fV.frequency.setValueAtTime(idx ? 920 : 720, tH + dl + 0.05); fV.Q.value = 3.5;
        gV.gain.setValueAtTime(0.0001, tH + dl + 0.05);
        gV.gain.linearRampToValueAtTime(0.065, tH + dl + 0.14);
        gV.gain.exponentialRampToValueAtTime(0.0001, tH + dl + 0.38);
        oV.connect(fV); fV.connect(gV); gV.connect(masterEfek);
        oV.start(tH + dl + 0.05); oV.stop(tH + dl + 0.42);
        /* Gesekan sprei & derit lembut kasur */
        mainNoise('pink', 0.18, 'bandpass', 1250, 720, 1.3, 0.055, dl + 0.25, 0.03);
        mainNoise('brown', 0.12, 'bandpass', 210, 150, 3.6, 0.09, dl + 0.32, 0.015);
      });
      /* Detak jantung lembut */
      [0.08, 0.30, 0.92, 1.14].forEach(function (dl, idx) {
        var oH = ctx.createOscillator(), gH = ctx.createGain();
        oH.type = 'sine'; oH.frequency.setValueAtTime(idx % 2 ? 55 : 68, tH + dl);
        oH.frequency.exponentialRampToValueAtTime(34, tH + dl + 0.11);
        gH.gain.setValueAtTime(0.001, tH + dl); gH.gain.linearRampToValueAtTime(0.17, tH + dl + 0.02); gH.gain.exponentialRampToValueAtTime(0.001, tH + dl + 0.13);
        oH.connect(gH); gH.connect(masterEfek); oH.start(tH + dl); oH.stop(tH + dl + 0.15);
      });
    } else if (jenis === 'sapa' || jenis === 'ngobrol') {
      /* Suara percakapan/sapaan karakter singkat ramah */
      var tSp = ctx.currentTime;
      [0, 0.13].forEach(function (dl, i) {
        var oS = ctx.createOscillator(), fS = ctx.createBiquadFilter(), gS = ctx.createGain();
        oS.type = 'triangle';
        oS.frequency.setValueAtTime(i ? 260 : 210, tSp + dl);
        oS.frequency.linearRampToValueAtTime(i ? 305 : 245, tSp + dl + 0.09);
        fS.type = 'bandpass'; fS.frequency.value = 950; fS.Q.value = 2.4;
        gS.gain.setValueAtTime(0.001, tSp + dl);
        gS.gain.linearRampToValueAtTime(0.09, tSp + dl + 0.02);
        gS.gain.exponentialRampToValueAtTime(0.001, tSp + dl + 0.10);
        oS.connect(fS); fS.connect(gS); gS.connect(masterEfek);
        oS.start(tSp + dl); oS.stop(tSp + dl + 0.12);
      });
    } else if (jenis === 'olahraga') {
      mainNada(74, 0.08, 'triangle', 0.2, 0, masterEfek);
      mainNada(79, 0.09, 'triangle', 0.22, 0.08, masterEfek);
      mainNada(83, 0.16, 'sine', 0.22, 0.16, masterEfek);
    } else if (jenis === 'adzan') {
      var tA = ctx.currentTime;
      var o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), fA = ctx.createBiquadFilter(), gA = ctx.createGain();
      o1.type = 'sawtooth'; o2.type = 'triangle';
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
      [62, 66, 69, 74].forEach(function (nd, idx) { mainNada(nd, 0.45, 'sine', 0.16, idx * 0.09, masterEfek); });
    } else if (jenis === 'meriah') {
      [72, 76, 79, 84, 88].forEach(function (nd, idx) { mainNada(nd, 0.25, 'triangle', 0.2, idx * 0.06, masterEfek); });
    } else if (jenis === 'petir') {
      /* P252 (Poin 3): SAMBARAN PETIR NYATA — 100% atmospheric shockwave & rolling echo (BUKAN oscillator sine kentut!) */
      /* 1) Ledakan kilatan listrik awal (sharp crack/snap 0–140ms) */
      mainNoise('white', 0.075, 'highpass', 1400, 620, 0.7, 0.42, 0, 0.002);
      mainNoise('white', 0.18, 'bandpass', 2200, 480, 0.9, 0.34, 0.018, 0.004);
      /* 2) Dentuman tekanan udara utama (broadband brown/pink lowpass burst 0.03–1.25s) */
      mainNoise('brown', 1.25, 'lowpass', 460, 72, 0.85, 0.56, 0.025, 0.022);
      mainNoise('pink', 0.85, 'bandpass', 210, 88, 0.75, 0.32, 0.06, 0.04);
      /* 3) Pantulan gema gemuruh langit bergulung tidak beraturan (0.55–4.1s) */
      mainNoise('brown', 1.55, 'lowpass', 240, 64, 0.9, 0.36, 0.52, 0.18);
      mainNoise('pink', 1.15, 'lowpass', 320, 82, 0.8, 0.22, 1.08, 0.14);
      mainNoise('brown', 2.15, 'lowpass', 165, 52, 0.85, 0.28, 1.55, 0.32);
    } else if (jenis === 'gemuruh') {
      /* P252 (Poin 3): Gemuruh awan petir jauh yang dalam, bergulung & realistis (3.2s) */
      mainNoise('brown', 1.8, 'lowpass', 185, 62, 0.8, 0.26, 0, 0.35);
      mainNoise('pink', 1.35, 'lowpass', 240, 78, 0.75, 0.14, 0.48, 0.25);
      mainNoise('brown', 2.0, 'lowpass', 140, 48, 0.85, 0.22, 1.15, 0.42);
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
    mesinUpdate: mesinUpdate,
    lingkunganUpdate: lingkunganUpdate,
    bunyiLubang: bunyiLubang,
    aturMusik: aturMusik,
    aturEfek: aturEfek,
    musikOn: function () { return setelan.musik; },
    efekOn: function () { return setelan.efek; },
    suasanaAktif: function () { return suasanaAktif; }
  };
})(window);
