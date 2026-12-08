/* mobil_desain.js — P81: Desain 100% Kode Asli untuk SEMUA 58 Model Mobil (Dealer, Garasi, Mangkal, & Narik 100% Identik + Animasi Live) */
(function (g) {
  'use strict';

  function geserHex(hex, delta) {
    var s = String(hex || '#94a3b8').replace('#', '');
    if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
    var r = Math.max(0, Math.min(255, parseInt(s.substr(0, 2), 16) + delta));
    var gr = Math.max(0, Math.min(255, parseInt(s.substr(2, 2), 16) + delta));
    var b = Math.max(0, Math.min(255, parseInt(s.substr(4, 2), 16) + delta));
    return '#' + ('0' + r.toString(16)).slice(-2) + ('0' + gr.toString(16)).slice(-2) + ('0' + b.toString(16)).slice(-2);
  }

  /* ---------- 1. ARCHETYPE KURVA BEZIER ASLI (VIEWBOX 0..200 x 0..92, HADAP KANAN) ----------
     Setiap mobil memiliki konfigurasi spesifik (siluet, kaca, pilar, bumper, cladding, grille, DRL, tail, velg, warna OEM)
     sehingga TIDAK ada dua model beda merek yang tampil sama! */
  var ARCH = {
    /* Gran Max: pikap semi-bonnet membulat, hidung pendek, bak rendah */
    granmax: {
      body: 'M 10,67 L 10,45 L 116,45 L 118,17 C 122,14 148,14 156,19 L 176,41 L 187,49 C 191,54 190,62 187,67 Z',
      glass: 'M 124,40 L 125,21 L 152,21 L 170,40 Z',
      pillars: [[148, 21, 2.2, 19]], bedLine: [10, 50, 115, 50], bedWall: [115, 17, 3, 29],
      wb: 44, wf: 162, wy: 68, wr: 13.5, rim: 'steel',
      head: [179, 50, 10, 6], tail: [9, 52, 4, 7], bumperF: [178, 57, 12, 10], mirror: [162, 37], handles: [[127, 46]],
      drvX: 142, drvY: 36, paxX: 131
    },
    /* Suzuki Carry: kabin tegak tinggi, jendela persegi lebar, bumper hitam tebal */
    carry: {
      body: 'M 10,67 L 10,44 L 114,44 L 116,15 C 120,13 152,13 158,17 L 177,40 L 188,46 L 189,67 Z',
      glass: 'M 122,39 L 122,19 L 154,19 L 170,39 Z',
      pillars: [], bedLine: [10, 49, 113, 49], bedWall: [113, 15, 3, 30],
      wb: 44, wf: 158, wy: 68, wr: 13.5, rim: 'steel',
      head: [179, 47, 10, 6.5], tail: [9, 51, 4, 7], bumperF: [178, 54, 12, 13], mirror: [162, 36], handles: [[126, 45]],
      drvX: 140, drvY: 35, paxX: 129
    },
    /* Mitsubishi L300: kabin kotak klasik hitam, kaca depan sangat tegak, teralis bak tinggi */
    l300: {
      body: 'M 9,67 L 9,44 L 116,44 L 118,16 C 122,14 156,14 162,17 L 177,41 L 186,46 L 187,67 Z',
      glass: 'M 124,38 L 124,20 L 157,20 L 170,38 Z',
      pillars: [], bedLine: [9, 49, 115, 49], bedWall: [113, 10, 4, 35], teralis: true,
      wb: 43, wf: 157, wy: 68, wr: 13.5, rim: 'steel',
      head: [181, 49, 6.5, 7], tail: [8, 51, 4, 7], bumperF: [179, 58, 9, 9], mirror: [168, 36], handles: [[128, 43]],
      drvX: 142, drvY: 34, paxX: 131
    },
    /* P201: Hino Dutro long chassis box: boks barang panjang (10–20% lebih panjang dari boks standar), kabin datar (cab-over) */
    hino_box: {
      body: 'M 3,64 L 3,3 L 147,3 L 147,26 L 151,26 L 152,10 C 154,7 178,7 182,10 L 190,30 L 193,40 L 193,66 L 3,66 Z',
      glass: 'M 157,31 L 158,14 L 179,14 L 187,31 Z',
      pillars: [[168, 14, 2, 17]], bedWall: [147, 24, 4, 40], sideTank: [92, 60, 26, 8],
      boxTruk: [3, 3, 144, 57], crease: 'M 152,40 L 192,40', chassis: [3, 59, 190, 6],
      wb: 46, wf: 172, wy: 70, wr: 12, rim: 'steel',
      head: [187, 44, 6, 6], tail: [2, 50, 3, 8], bumperF: [184, 57, 10, 9], mirror: [192, 22], handles: [[161, 36]],
      drvX: 176, drvY: 28, paxX: 163
    },
    /* Isuzu Traga: kabin semi-truk lebih tinggi, bak super panjang, tangki samping */
    traga: {
      body: 'M 8,66 L 8,43 L 122,43 L 125,13 C 130,11 161,11 168,16 L 183,39 L 189,47 L 189,66 Z',
      glass: 'M 131,37 L 131,17 L 164,17 L 177,37 Z',
      pillars: [], bedLine: [8, 48, 121, 48], bedWall: [120, 13, 3.5, 31], sideTank: [80, 56, 28, 10],
      wb: 42, wf: 160, wy: 68, wr: 14, rim: 'steel',
      head: [182, 48, 7.5, 8], tail: [7, 50, 4, 7], bumperF: [180, 57, 10, 9], mirror: [172, 34], handles: [[135, 44]],
      drvX: 148, drvY: 33, paxX: 138
    },
    /* Hilux Rangga: pikap modern bermoncong kotak */
    hilux_rangga: {
      body: 'M 12,67 L 12,44 L 106,44 L 107,18 C 110,15 138,15 144,18 L 159,38 L 186,42 C 190,44 191,53 190,67 Z',
      glass: 'M 113,38 L 113,21 L 141,21 L 154,38 Z',
      pillars: [[134, 21, 2.2, 17]], bedLine: [12, 49, 105, 49], bedWall: [104, 18, 3, 27],
      wb: 46, wf: 158, wy: 68, wr: 14.5, rim: 'steel',
      head: [182, 45, 8, 6], tail: [11, 49, 4, 8], bumperF: [179, 55, 12, 12], mirror: [147, 36], handles: [[120, 44]],
      drvX: 132, drvY: 35, paxX: 0
    },
    /* Triton Single Cab 4x4: tinggi gagah, overfender hitam, ban A/T besar */
    triton_sc: {
      body: 'M 11,63 L 12,41 L 98,41 L 102,16 C 107,14 136,14 142,17 L 159,36 L 186,40 C 191,42 192,51 190,63 Z',
      glass: 'M 108,36 L 110,20 L 139,20 L 153,36 Z',
      pillars: [[130, 20, 2.2, 16]], bedLine: [12, 46, 97, 46], bedWall: [97, 16, 3, 26],
      wb: 45, wf: 157, wy: 67, wr: 16, rim: 'offroad', clad: true,
      head: [180, 42, 10, 5.5], tail: [11, 44, 4.5, 9], step: [78, 64, 54, 3], mirror: [145, 34], handles: [[118, 42]],
      drvX: 128, drvY: 33, paxX: 0
    },
    /* Hilux Double Cabin 4x4 */
    hilux_dc: {
      body: 'M 9,63 L 10,40 L 66,40 L 70,16 C 74,14 134,14 142,17 L 160,36 L 188,40 C 192,42 193,51 191,63 Z',
      glass: 'M 75,36 L 78,20 L 139,20 L 154,36 Z',
      pillars: [[108, 20, 3.2, 16], [75, 20, 2.5, 16]], bedLine: [10, 45, 65, 45], rollbar: 'M 64,40 L 58,17 L 71,17',
      wb: 43, wf: 159, wy: 67, wr: 16, rim: 'offroad', clad: true,
      head: [180, 42, 10, 5.5], tail: [9, 44, 4.5, 10], step: [68, 64, 72, 3.2], mirror: [145, 34], handles: [[90, 41], [122, 41]],
      drvX: 126, drvY: 33, paxX: 92
    },
    /* Honda Brio: hatchback kompak rendah sporty, kaca bagasi hitam melandai tajam, hidung Solid Wing */
    brio: {
      body: 'M 25,68 C 22,60 22,49 26,42 L 36,24 C 44,20 102,19 120,23 L 146,41 C 160,42 172,45 176,50 C 179,55 179,62 176,68 Z',
      glass: 'M 32,42 L 40,26 C 54,23 101,23 116,26 L 139,41 Z',
      pillars: [[88, 24, 3.2, 17], [56, 25, 2.8, 17]], crease: 'M 28,50 C 72,47 122,44 166,45',
      wb: 50, wf: 149, wy: 68, wr: 13.5, rim: 'alloy5',
      head: [163, 46, 13, 4.6], tail: [23, 44, 7.5, 6.2], spoiler: [27, 21, 13, 3.2], mirror: [133, 39], handles: [[72, 45], [110, 44]],
      drvX: 112, drvY: 38, paxX: 74
    },
    /* Agya GR / Ayla: hatchback tajam modern, bumper depan trapezoidal agresif, pilar C mengambang */
    agya_ayla: {
      body: 'M 24,68 C 21,59 22,48 27,41 L 39,23 C 50,20 108,20 123,24 L 149,40 C 162,42 173,45 177,50 C 180,55 180,62 177,68 Z',
      glass: 'M 35,41 L 44,25 C 60,22 107,23 119,26 L 142,40 Z',
      pillars: [[91, 23, 3.2, 17], [60, 24, 2.8, 17]], floatD: 'M 27,41 L 35,25 L 42,25 L 35,41 Z', crease: 'M 32,49 C 78,47 126,46 168,46',
      wb: 50, wf: 150, wy: 68, wr: 13.5, rim: 'sport',
      head: [164, 46, 13, 4.4], tail: [23, 44, 7.5, 6.0], spoiler: [29, 22, 14, 3.2], mirror: [135, 39], handles: [[75, 45], [112, 45]],
      drvX: 114, drvY: 38, paxX: 76
    },
    /* Wuling Air EV: mikro EV 2-pintu super mungil mengotak + jendela belakang split vertikal + bar LED */
    airev: {
      body: 'M 46,69 C 43,61 44,34 47,20 C 52,14 123,14 134,19 L 151,39 C 156,43 158,48 158,55 C 158,62 157,66 154,69 Z',
      glass: 'M 52,39 L 55,21 C 68,18 119,18 130,22 L 146,39 Z',
      pillars: [[96, 19, 3.8, 20], [72, 20, 4.8, 19]], ev: true,
      wb: 66, wf: 137, wy: 70, wr: 11.8, rim: 'aero',
      drlBar: [138, 41, 19, 2.8], tail: [44, 44, 5, 7], mirror: [136, 38], handles: [[92, 46]],
      drvX: 116, drvY: 37, paxX: 78
    },
    /* Wuling BinguoEV: retro membulat ikonik + atap 2-tone putih gading + lampu oval */
    binguoev: {
      body: 'M 22,68 C 17,58 19,43 28,36 C 36,24 50,19 96,19 C 116,19 131,26 144,39 C 157,41 171,45 176,52 C 180,58 179,64 175,68 Z',
      glass: 'M 34,39 C 42,26 54,23 94,23 C 112,23 124,28 137,39 Z',
      pillars: [[86, 23, 3, 16], [56, 24, 2.6, 15]], ev: true, roof: '#faf7f0',
      wb: 49, wf: 147, wy: 68, wr: 13.8, rim: 'retro', chromeWin: true,
      head: [163, 46, 11, 6.2], tail: [20, 46, 7, 6.4], mirror: [129, 38], handles: [[72, 45], [108, 45]],
      drvX: 110, drvY: 38, paxX: 72
    },
    /* Wuling Cloud EV: membulat lembut ala awan + handle rata */
    cloudev: {
      body: 'M 17,68 C 13,58 15,44 23,37 L 37,20 C 50,16 116,16 131,21 L 155,39 L 179,44 C 185,47 185,57 182,68 Z',
      glass: 'M 31,39 L 43,23 C 58,20 116,20 128,24 L 149,39 Z',
      pillars: [[94, 21, 3.2, 18], [58, 22, 2.8, 17]], floatD: 'M 22,39 L 32,23 L 38,23 L 31,39 Z', ev: true,
      wb: 47, wf: 153, wy: 68, wr: 14, rim: 'aero',
      drlBar: [170, 46, 13, 3.5], tail: [16, 42, 9, 4.5], mirror: [140, 37], handles: [[76, 44], [114, 44]],
      drvX: 118, drvY: 36, paxX: 78
    },
    /* Calya / Sigra: LCGC 7-seater kompak, kaca kuarter belakang lebar */
    calya_sigra: {
      body: 'M 15,68 C 13,58 14,42 18,36 L 28,18 C 38,16 118,16 130,20 L 152,38 L 180,43 C 185,46 186,57 183,68 Z',
      glass: 'M 24,37 L 32,22 L 126,22 L 146,37 Z',
      pillars: [[96, 22, 3.2, 16], [56, 22, 3, 16]], floatD: 'M 17,37 L 25,22 L 32,22 L 25,37 Z',
      wb: 46, wf: 154, wy: 68, wr: 13.5, rim: 'alloy5',
      head: [170, 45, 11, 5.5], tail: [14, 40, 7, 7], mirror: [137, 36], handles: [[74, 42], [116, 42]],
      drvX: 118, drvY: 35, paxX: 76
    },
    /* Avanza / Xenia / Veloz / BYD M6: LMPV FWD kompak ramping, kap miring elegan, kaca 3-jendela */
    avanza_mpv: {
      body: 'M 17,68 C 14,58 15,46 20,39 L 31,21 C 43,18 115,18 131,23 L 154,40 L 182,46 C 187,49 187,59 184,68 Z',
      glass: 'M 27,40 L 36,24 C 54,22 113,22 127,25 L 147,40 Z',
      pillars: [[98, 23, 3.2, 17], [59, 23, 3, 17]], floatD: 'M 19,40 L 28,24 L 36,24 L 28,40 Z',
      crease: 'M 24,47 C 72,46 126,45 172,47',
      wb: 48, wf: 155, wy: 68, wr: 13.6, rim: 'alloy10',
      head: [170, 47, 12, 4.5], tail: [16, 41, 8.5, 5.2], mirror: [140, 39], handles: [[78, 45], [118, 45]],
      drvX: 120, drvY: 37, paxX: 80
    },
    /* Suzuki Ertiga: MPV mengalir halus, pilar D hitam mengambang, lampu belakang L vertikal */
    ertiga: {
      body: 'M 14,68 C 12,57 13,44 17,37 L 28,19 C 42,17 116,17 132,21 L 156,39 L 184,45 C 189,48 189,58 186,68 Z',
      glass: 'M 25,39 L 34,22 L 128,22 L 149,39 Z',
      pillars: [[99, 22, 3, 17], [58, 22, 2.8, 17]], floatD: 'M 17,39 L 25,22 L 34,22 L 26,39 Z',
      wb: 46, wf: 156, wy: 68, wr: 13.8, rim: 'alloy5',
      head: [173, 46, 12, 5], tail: [13, 35, 6.5, 13], mirror: [141, 38], handles: [[77, 44], [119, 44]],
      drvX: 120, drvY: 36, paxX: 78
    },
    /* Mitsubishi Xpander: hidung Dynamic Shield tegak tinggi, lampu utama di bumper bawah, overfender kotak */
    xpander: {
      body: 'M 11,67 C 9,55 10,41 16,35 L 26,17 C 39,15 118,15 133,19 L 157,36 L 186,38 C 191,40 192,48 190,56 L 187,67 Z',
      glass: 'M 23,37 L 31,21 L 128,21 L 150,36 Z',
      pillars: [[98, 21, 3.2, 16], [58, 21, 3, 16]], floatD: 'M 15,37 L 24,21 L 31,21 L 24,37 Z',
      crease: 'M 19,48 C 66,45 128,42 180,41',
      wb: 46, wf: 157, wy: 68, wr: 14.8, rim: 'turbine', clad: true,
      head: [176, 39, 13, 3.4], tail: [11, 36, 8.5, 9.5], mirror: [141, 36], handles: [[78, 43], [119, 43]],
      drvX: 120, drvY: 35, paxX: 78
    },
    /* Hyundai Stargazer: kapsul one-curve aerodinamis (kaca depan & kap menyatu mulus) + Horizon DRL */
    stargazer: {
      body: 'M 13,68 C 10,57 12,42 19,34 C 25,26 32,19 42,16 C 64,12 114,13 139,21 C 160,28 178,39 189,48 C 192,53 191,61 187,68 Z',
      glass: 'M 27,38 L 39,21 C 62,17 116,18 136,24 L 164,39 Z',
      pillars: [[100, 19, 3.2, 19], [60, 20, 3, 18]],
      wb: 46, wf: 156, wy: 68, wr: 14.2, rim: 'aero',
      drlBar: [171, 43, 17, 2.8], tail: [13, 37, 7.5, 11], mirror: [147, 37], handles: [[78, 44], [120, 44]],
      drvX: 122, drvY: 36, paxX: 78
    },
    /* Innova Reborn: MPV panjang berotot + jendela belakang segitiga naik tajam khas Reborn */
    innova_reborn: {
      body: 'M 8,67 C 7,56 8,42 14,35 L 26,16 C 40,14 120,14 136,19 L 160,37 L 188,41 C 193,44 193,56 189,67 Z',
      glass: 'M 20,34 L 31,19 L 131,19 L 153,37 L 52,37 L 38,33 Z',
      pillars: [[99, 19, 3.4, 18], [58, 19, 3.2, 18]], crease: 'M 18,45 C 76,43 134,42 180,43',
      wb: 45, wf: 158, wy: 68, wr: 14.8, rim: 'alloy5',
      head: [174, 43, 14, 4.8], tail: [9, 37, 8.5, 7], spoiler: [15, 16, 14, 3], mirror: [142, 36], handles: [[76, 43], [118, 43]],
      drvX: 120, drvY: 35, paxX: 78
    },
    /* Innova Zenix: MPV-Crossover berotot + kap mesin datar tinggi + overfender hitam */
    innova_zenix: {
      body: 'M 9,67 C 8,55 9,41 15,34 L 26,15 C 40,12 122,12 137,17 L 160,35 L 188,37 C 193,40 194,55 190,67 Z',
      glass: 'M 23,35 L 32,18 L 132,18 L 154,35 Z',
      pillars: [[100, 18, 3.4, 17], [58, 18, 3.2, 17]], crease: 'M 18,44 C 74,42 132,40 182,40',
      wb: 46, wf: 158, wy: 67, wr: 15.4, rim: 'alloy10', clad: true, chromeWin: true,
      head: [175, 39, 13, 4.6], tail: [10, 36, 8.5, 6.5], spoiler: [15, 15, 14, 3.4], mirror: [144, 34], handles: [[78, 41], [120, 41]],
      drvX: 122, drvY: 34, paxX: 80
    },
    /* LSUV 7-Seater (Terios / Rush / XL7 / BR-V): tinggi gagah + roof rail + cladding */
    lsuv: {
      body: 'M 14,65 C 12,54 13,41 18,35 L 28,17 C 42,15 118,15 130,19 L 152,36 L 183,40 C 188,43 189,55 186,65 Z',
      glass: 'M 26,37 L 34,21 L 126,21 L 146,37 Z',
      pillars: [[96, 21, 3.2, 16], [58, 21, 3, 16]],
      wb: 47, wf: 155, wy: 66, wr: 15, rim: 'alloy5', clad: true, roofRail: [34, 14, 84],
      head: [171, 42, 12, 5], tail: [13, 38, 8, 6.5], spoiler: [19, 17, 13, 3.2], mirror: [138, 35], handles: [[76, 42], [116, 42]],
      drvX: 118, drvY: 34, paxX: 76
    },
    /* Compact Turbo SUV (Raize / Creta / Yaris Cross / Atto 3): bodi kompak berotot 5-seater */
    compact_suv: {
      body: 'M 20,66 C 17,55 18,42 23,36 L 35,18 C 48,16 116,16 128,20 L 150,37 L 179,41 C 184,44 185,55 182,66 Z',
      glass: 'M 32,37 L 41,22 L 124,22 L 144,37 Z',
      pillars: [[94, 22, 3.2, 15], [60, 22, 3, 15]],
      wb: 49, wf: 152, wy: 67, wr: 15, rim: 'sport', clad: true,
      head: [168, 43, 12, 5], tail: [18, 39, 8, 6], spoiler: [24, 18, 13, 3.2], mirror: [136, 35], handles: [[76, 42], [114, 42]],
      drvX: 116, drvY: 34, paxX: 76
    },
    /* Coupe-SUV (Honda HR-V / BYD Sealion 7): atap miring coupe sporty + handle belakang tersembunyi */
    coupe_suv: {
      body: 'M 14,66 C 12,56 14,44 22,37 L 43,19 C 56,16 116,16 132,21 L 156,37 L 184,42 C 189,45 190,56 186,66 Z',
      glass: 'M 33,38 L 48,22 C 62,20 116,20 129,24 L 150,38 Z',
      pillars: [[98, 21, 3.2, 17], [62, 22, 3, 16]],
      wb: 48, wf: 156, wy: 67, wr: 15, rim: 'turbine', clad: true,
      head: [173, 44, 12, 4.5], tail: [15, 40, 11, 4.5], spoiler: [27, 21, 14, 3], mirror: [142, 35], handles: [[118, 42]],
      drvX: 120, drvY: 35, paxX: 80
    },
    /* Hyundai IONIQ 5: sudut tajam origami + garis lipatan diagonal Z di pintu + velg fractal */
    ioniq5: {
      body: 'M 14,67 L 16,42 L 32,19 C 46,16 122,16 135,20 L 156,38 L 185,42 L 188,54 L 185,67 Z',
      glass: 'M 28,39 L 38,22 L 131,22 L 150,39 Z',
      pillars: [[98, 22, 3.4, 17], [56, 22, 3.2, 17]], crease: 'M 54,57 L 138,40', ev: true,
      wb: 46, wf: 158, wy: 67, wr: 15.5, rim: 'aero', clad: true,
      head: [175, 44, 10, 5], tail: [15, 43, 8, 5], spoiler: [22, 18, 13, 3.2], mirror: [142, 36], handles: [[76, 44], [116, 44]],
      drvX: 120, drvY: 35, paxX: 78
    },
    /* Toyota Fortuner: SUV bongsor + garis kaca belakang menanjak gelombang ikonik + floating D-pillar */
    fortuner: {
      body: 'M 9,64 C 8,53 9,39 14,32 L 25,14 C 40,11 122,11 137,16 L 157,33 L 188,37 C 193,40 194,54 190,64 Z',
      glass: 'M 20,31 L 30,17 L 131,17 L 151,34 L 54,34 C 42,34 32,30 20,31 Z',
      pillars: [[100, 17, 3.6, 17], [58, 17, 3.4, 17]], floatD: 'M 15,32 L 24,17 L 30,17 L 22,31 Z',
      wb: 45, wf: 159, wy: 66, wr: 16.2, rim: 'sport', clad: true, roofRail: [31, 11, 94], chromeWin: true,
      head: [176, 39, 14, 4.8], tail: [10, 34, 9.5, 5.2], step: [64, 64, 76, 3.2], spoiler: [14, 14, 13, 3.2], mirror: [142, 33], handles: [[76, 40], [118, 40]],
      drvX: 122, drvY: 32, paxX: 80
    },
    /* Mitsubishi Pajero Sport: bodi berotot Dynamic Shield + lampu belakang vertikal menjuntai khas Pajero */
    pajerosport: {
      body: 'M 9,64 C 8,53 9,39 15,32 L 26,14 C 41,11 122,11 136,16 L 157,33 L 188,37 C 193,40 194,54 190,64 Z',
      glass: 'M 22,32 L 32,17 L 130,17 L 150,34 L 54,34 Z',
      pillars: [[99, 17, 3.4, 17], [58, 17, 3.2, 17]], crease: 'M 18,44 C 76,42 134,40 182,40',
      wb: 45, wf: 159, wy: 66, wr: 16.2, rim: 'alloy10', clad: true, roofRail: [32, 11, 92], chromeWin: true,
      head: [176, 39, 14, 4.6], tail: [10, 33, 5.5, 19], step: [64, 64, 76, 3.2], spoiler: [15, 14, 13, 3.2], mirror: [141, 33], handles: [[76, 40], [118, 40]],
      drvX: 120, drvY: 32, paxX: 78
    },
    /* Flagship Big SUV (CR-V / Palisade / Land Cruiser 300): panjang tegak & kaca baris ke-3 besar */
    flagship_suv: {
      body: 'M 9,64 C 8,52 9,38 13,31 L 20,13 C 34,11 124,11 138,15 L 157,34 L 189,37 C 194,40 194,54 191,64 Z',
      glass: 'M 18,35 L 25,17 L 133,17 L 151,35 Z',
      pillars: [[102, 17, 3.8, 18], [56, 17, 3.8, 18]],
      wb: 44, wf: 160, wy: 66, wr: 16.2, rim: 'alloy10', clad: true, roofRail: [26, 10, 100], chromeWin: true,
      head: [177, 39, 13, 6], tail: [9, 34, 7, 10], step: [62, 64, 78, 3.4], spoiler: [12, 13, 12, 3.2], mirror: [143, 32], handles: [[76, 40], [118, 40]],
      drvX: 122, drvY: 32, paxX: 78
    },
    /* Suzuki Jimny 5-Door: retro 4x4 sangat mengotak + overfender kotak + ban serep belakang */
    jimny: {
      body: 'M 24,65 L 24,17 C 26,14 128,14 132,16 L 142,37 L 176,39 C 180,41 180,55 178,65 Z',
      glass: 'M 30,37 L 30,20 L 128,20 L 137,37 Z',
      pillars: [[94, 20, 4, 17], [56, 20, 3.8, 17]], spare: [11, 33, 12, 26],
      wb: 50, wf: 152, wy: 66, wr: 15.5, rim: 'offroad', clad: true,
      head: [171, 41, 7, 7], tail: [23, 55, 5, 6], mirror: [134, 34], handles: [[72, 41], [110, 41]],
      drvX: 112, drvY: 34, paxX: 74
    },
    /* Mercedes-AMG G 63: G-Wagon ikonik, knalpot samping, lis pelindung, ban serep besar */
    g63: {
      body: 'M 20,64 L 20,12 C 22,10 132,10 136,13 L 146,35 L 184,37 C 188,39 188,54 186,64 Z',
      glass: 'M 27,35 L 27,16 L 132,16 L 141,35 Z',
      pillars: [[96, 16, 4.2, 19], [56, 16, 4, 19]], spare: [6, 28, 13, 29], crease: 'M 20,40 L 185,40',
      wb: 49, wf: 157, wy: 66, wr: 16.5, rim: 'sport', caliper: '#ef4444', clad: true,
      head: [177, 40, 8, 8], tail: [19, 53, 5, 6], step: [66, 63, 74, 3.8], exhaust: [72, 66, 16, 3], mirror: [138, 32], handles: [[74, 42], [116, 42]],
      drvX: 116, drvY: 32, paxX: 76
    },
    /* Honda Civic RS / BYD Seal / Tesla Model 3: sedan fastback rendah sporty */
    sedan_sport: {
      body: 'M 11,68 C 9,59 11,48 18,44 L 40,39 L 62,23 C 76,20 112,20 126,24 L 152,40 L 185,46 C 190,49 190,59 187,68 Z',
      glass: 'M 42,41 L 64,26 C 78,24 110,24 122,27 L 145,41 Z',
      pillars: [[98, 24, 3, 17]],
      wb: 44, wf: 158, wy: 68, wr: 14, rim: 'sport',
      head: [173, 47, 14, 4.4], tail: [11, 45, 10, 4.8], spoiler: [13, 41, 14, 2.8], mirror: [138, 39], handles: [[76, 45], [116, 45]],
      drvX: 116, drvY: 37, paxX: 78
    },
    /* Camry / BMW 330i: sedan 3-box eksekutif klasik (kap mesin panjang + bagasi tegas) */
    sedan_exec: {
      body: 'M 10,68 C 8,58 9,48 15,43 L 34,40 L 52,22 C 68,19 112,19 126,23 L 152,40 L 186,45 C 191,48 191,59 188,68 Z',
      glass: 'M 42,40 L 56,25 C 72,22 110,22 122,25 L 145,40 Z',
      pillars: [[96, 23, 3, 17]], chromeWin: true,
      wb: 43, wf: 159, wy: 68, wr: 14, rim: 'alloy10',
      head: [174, 47, 14, 4.4], tail: [10, 45, 11, 5.2], mirror: [136, 38], handles: [[74, 44], [114, 44]],
      drvX: 114, drvY: 37, paxX: 76
    },
    /* Toyota GR 86: coupe sport 2-pintu rendah + kap panjang + ducktail */
    gr86: {
      body: 'M 12,68 C 10,59 12,49 20,44 L 40,39 L 64,26 C 78,23 106,23 121,28 L 146,42 L 184,47 C 189,50 190,60 186,68 Z',
      glass: 'M 48,42 L 66,28 C 80,25 104,26 117,30 L 140,42 Z',
      pillars: [[96, 26, 2.6, 16]],
      wb: 46, wf: 156, wy: 68, wr: 14.5, rim: 'sport', caliper: '#ef4444',
      head: [172, 48, 14, 4.6], tail: [13, 46, 10, 4.4], spoiler: [14, 41, 16, 3], mirror: [134, 40], handles: [[100, 46]],
      drvX: 108, drvY: 38, paxX: 0
    },
    /* Porsche 911 Carrera S: flyline ikonik melandai mulus dari atap kubah ke buritan + lampu depan oval menonjol */
    porsche911: {
      body: 'M 10,68 C 8,60 12,49 21,45 C 36,39 50,33 66,26 C 80,22 98,22 115,26 C 129,30 142,39 156,43 C 168,41 182,45 190,52 C 193,57 191,64 186,68 Z',
      glass: 'M 52,41 C 66,30 86,26 111,28 C 124,30 136,37 146,42 Z',
      pillars: [[100, 28, 2.4, 14]], chromeWin: true,
      wb: 46, wf: 156, wy: 68, wr: 14.8, rim: 'sport', caliper: '#eab308',
      head: [168, 43, 12, 6.2], tail: [11, 46, 13, 3.2], spoiler: [14, 43, 17, 2.4], mirror: [135, 39], handles: [[104, 47]],
      drvX: 110, drvY: 38, paxX: 0
    },
    /* Toyota HiAce Premio: van travel panjang 4 jendela + atap tinggi */
    hiace: {
      body: 'M 7,68 L 7,13 C 12,11 144,11 156,14 L 176,38 L 191,44 C 194,48 194,59 191,68 Z',
      glass: 'M 14,38 L 14,17 L 152,17 L 170,38 Z',
      pillars: [[126, 17, 3.2, 21], [90, 17, 3, 21], [54, 17, 3, 21]], crease: 'M 14,44 L 124,44',
      wb: 42, wf: 162, wy: 68, wr: 14.5, rim: 'alloy5',
      head: [181, 46, 10, 6], tail: [7, 38, 5, 16], mirror: [163, 36], handles: [[118, 44], [144, 44]],
      drvX: 146, drvY: 34, paxX: 72
    },
    /* Hyundai Staria: van futuristik moncong peluru + jendela raksasa rendah */
    staria: {
      body: 'M 9,68 L 9,14 C 16,11 118,11 136,16 C 156,22 175,34 189,47 C 192,52 192,61 189,68 Z',
      glass: 'M 16,42 L 16,18 L 134,19 C 152,24 166,34 176,42 Z',
      pillars: [[118, 19, 3.2, 23], [74, 18, 3.2, 24]],
      wb: 44, wf: 158, wy: 68, wr: 14.5, rim: 'alloy10',
      drlBar: [173, 44, 16, 3], tail: [9, 24, 5, 28], mirror: [152, 39], handles: [[110, 47], [134, 47]],
      drvX: 138, drvY: 35, paxX: 74
    },
    /* P257 (Poin 9): Bus Besar SHD / Executive / DAMRI / Pariwisata — bodi coach tinggi, jendela panoramik, bagasi bawah, LED rute, & avatar supir terlihat di kabin depan */
    bus_coach: {
      body: 'M 4,67 L 4,10 C 4,6 10,5 18,5 L 180,5 C 188,5 193,9 195,18 L 196,65 C 196,67 194,68 190,68 L 8,68 C 5,68 4,67 4,67 Z',
      glass: 'M 10,36 L 10,12 L 188,12 L 192,36 Z',
      pillars: [[42, 12, 3, 24], [76, 12, 3, 24], [110, 12, 3, 24], [144, 12, 3, 24], [170, 12, 3, 24]],
      crease: 'M 8,42 L 192,42',
      chassis: [58, 49, 86, 17],
      wb: 42, wf: 162, wy: 70, wr: 12.5, rim: 'alloy10', chromeWin: true,
      head: [189, 50, 7, 6], tail: [4, 46, 4, 14], bumperF: [184, 60, 12, 8], mirror: [195, 20], handles: [[176, 44]],
      drvX: 181, drvY: 31, paxX: 128
    },
    /* Alphard / Vellfire / Lexus LM: VIP luxury MPV dgn buritan melengkung halus, pilar B sirip hiu, floating roof & grille krom */
    luxvan: {
      body: 'M 12,67 C 8,62 8,50 10,36 L 13,18 Q 16,12 24,12 L 143,12 L 168,34 L 189,39 C 192,43 192,58 187,67 Z',
      glass: 'M 16,38 L 17,19 Q 18,16 23,16 L 141,16 L 164,37 Z',
      pillars: [[115, 16, 5.5, 22], [72, 16, 4.2, 22], [17, 16, 4.5, 22]],
      crease: 'M 22,49 L 170,46',
      chromeTrim: 'M 16,38 L 114,38 L 120,17 L 125,17 L 119,39 L 164,39 M 56,65 L 145,65',
      chromeGrille: [185, 39, 6.5, 25],
      wb: 44, wf: 158, wy: 68, wr: 14.5, rim: 'alloy10', chromeWin: true,
      head: [173, 39, 15, 6], tail: [10, 31, 10, 8.5], spoiler: [11, 12, 12, 3.2], mirror: [148, 35], handles: [[105, 42], [123, 42]],
      drvX: 136, drvY: 34, paxX: 78
    },
    /* P339: Archetype Supercar Eropa — Lamborghini (wedge tajam satu sudut) & Ferrari (fender melengkung eksotis) */
    lambo_mid: {
      body: 'M 8,67 C 7,60 11,48 20,45 L 48,41 L 84,26 C 98,23 116,25 136,35 L 160,44 L 191,53 C 195,56 194,63 188,67 Z',
      glass: 'M 70,41 L 88,28 C 100,26 115,28 130,36 L 150,43 Z',
      pillars: [[112, 28, 2.4, 15]], crease: 'M 38,53 L 86,44 L 148,46',
      wb: 46, wf: 158, wy: 68, wr: 15.0, rim: 'sport', caliper: '#facc15',
      head: [173, 49, 16, 3.2], tail: [10, 46, 12, 3.2], spoiler: [9, 36, 19, 3.0], mirror: [139, 40], handles: [[98, 48]],
      drvX: 112, drvY: 40, paxX: 0
    },
    ferrari_mid: {
      body: 'M 10,67 C 8,59 12,48 22,44 L 50,40 C 66,28 86,25 110,28 C 128,31 144,39 158,43 C 170,41 184,45 192,53 C 194,59 191,65 186,67 Z',
      glass: 'M 62,40 C 74,30 90,28 108,29 C 122,31 135,38 146,42 Z',
      pillars: [[104, 29, 2.2, 13]], crease: 'M 50,54 C 76,45 108,44 136,47',
      wb: 46, wf: 157, wy: 68, wr: 15.0, rim: 'sport', caliper: '#ef4444',
      head: [172, 45, 15, 4.2], tail: [11, 45, 10, 4.4], spoiler: [13, 42, 15, 2.2], mirror: [136, 40], handles: [[100, 47]],
      drvX: 110, drvY: 39, paxX: 0
    },
    gt_euro: {
      body: 'M 10,67 C 9,58 11,47 18,43 L 40,38 L 62,23 C 76,20 104,20 118,26 L 142,38 C 160,39 180,42 188,48 C 191,54 190,62 186,67 Z',
      glass: 'M 48,39 L 66,25 C 79,23 102,23 114,28 L 136,39 Z',
      pillars: [[94, 24, 2.6, 15]], crease: 'M 32,47 L 168,45',
      wb: 45, wf: 158, wy: 68, wr: 14.5, rim: 'alloy10', caliper: '#ef4444', chromeWin: true,
      head: [173, 45, 13, 5], tail: [11, 44, 11, 4.5], spoiler: [13, 40, 14, 2.5], mirror: [130, 37], handles: [[98, 45]],
      drvX: 106, drvY: 36, paxX: 0
    },
    urus_suv: {
      body: 'M 12,65 C 10,55 12,42 19,35 L 40,18 C 56,15 118,15 135,20 L 158,36 L 187,41 C 191,44 192,55 188,65 Z',
      glass: 'M 30,36 L 45,21 C 62,19 116,19 131,23 L 152,36 Z',
      pillars: [[98, 20, 3.4, 16], [62, 20, 3, 16]], crease: 'M 22,47 L 176,41',
      wb: 46, wf: 158, wy: 66, wr: 16, rim: 'sport', caliper: '#facc15', clad: true,
      head: [174, 42, 13, 4.5], tail: [13, 39, 11, 4.5], spoiler: [24, 18, 15, 3.2], mirror: [142, 34], handles: [[78, 41], [118, 41]],
      drvX: 120, drvY: 33, paxX: 80
    },
    rolls_sedan: {
      body: 'M 8,67 C 7,57 8,45 13,40 L 34,37 L 48,18 C 66,15 116,15 132,19 L 152,36 L 188,39 C 192,42 192,56 189,67 Z',
      glass: 'M 40,37 L 52,21 C 68,18 114,18 128,21 L 146,37 Z',
      pillars: [[96, 19, 3.8, 18], [58, 20, 3, 17]], chromeWin: true, chromeGrille: [185, 42, 6, 21],
      wb: 43, wf: 160, wy: 68, wr: 14.8, rim: 'retro',
      head: [174, 42, 11, 5.5], tail: [9, 43, 8, 7], mirror: [138, 35], handles: [[90, 42], [102, 42]],
      drvX: 118, drvY: 34, paxX: 74
    },
    rolls_suv: {
      body: 'M 10,64 L 10,36 L 20,13 C 34,11 128,11 142,15 L 158,34 L 189,37 C 193,40 193,54 190,64 Z',
      glass: 'M 22,35 L 27,17 L 136,17 L 152,35 Z',
      pillars: [[102, 17, 4, 18], [58, 17, 3.6, 18]], chromeWin: true, chromeGrille: [186, 40, 6, 20],
      wb: 44, wf: 160, wy: 66, wr: 16.5, rim: 'alloy10', clad: true,
      head: [175, 39, 11, 6], tail: [10, 38, 6, 10], step: [62, 64, 78, 3.4], mirror: [144, 32], handles: [[90, 40], [102, 40]],
      drvX: 122, drvY: 32, paxX: 76
    },
    taycan_ev: {
      body: 'M 10,68 C 9,59 11,48 18,43 L 40,36 C 58,22 86,19 118,22 C 134,25 148,35 160,40 L 186,45 C 190,48 190,59 187,68 Z',
      glass: 'M 42,39 L 60,24 C 76,22 114,22 128,25 L 148,39 Z',
      pillars: [[98, 22, 3, 17]], ev: true,
      wb: 45, wf: 158, wy: 68, wr: 14.5, rim: 'aero', caliper: '#ef4444',
      head: [173, 46, 13, 4.5], tail: [11, 45, 12, 3.5], mirror: [138, 37], handles: [[76, 44], [116, 44]],
      drvX: 116, drvY: 36, paxX: 78
    },
    mini_hatch: {
      body: 'M 26,68 C 23,59 23,46 27,39 L 36,20 C 46,17 108,17 120,21 L 142,38 L 172,44 C 178,47 179,57 176,68 Z',
      glass: 'M 36,39 L 42,23 C 56,21 104,21 116,24 L 136,39 Z',
      pillars: [[90, 22, 3.2, 17], [56, 22, 2.8, 17]],
      wb: 50, wf: 148, wy: 68, wr: 13.8, rim: 'sport', caliper: '#ef4444',
      head: [164, 44, 11, 7], tail: [24, 43, 7, 7], spoiler: [28, 19, 13, 3.5], mirror: [130, 36], handles: [[104, 43]],
      drvX: 110, drvY: 36, paxX: 74
    }
  };

  /* ---------- 2. SPESIFIKASI PER MODEL (SEMUA 58 MOBIL DI N.mobil) ---------- */
  /* ---------- P499: BODI MOBIL GENERASI BARU — dibangun dari parameter kelas (orisinal, bukan tiruan model pabrikan) ----------
     Proporsi realistis: roda besar, overhang pendek, lekuk spakbor (wheel arch) asli, rumah kaca meruncing, garis bahu, kap & kaca depan miring.
     Dipakai kartu dealer (SVG) dan kanvas jalan; supir, lampu, muatan pikap, lumpur tetap memakai field yang sama. */
  function f1(v) { return Math.round(v * 10) / 10; }
  function dP(arr) {
    var out = [], i = 0;
    while (i < arr.length) {
      var c = arr[i++];
      if (c === 'Z') { out.push('Z'); continue; }
      var n = c === 'C' ? 6 : 2, pts = [];
      for (var j = 0; j < n; j += 2) { pts.push(f1(arr[i + j]) + ',' + f1(arr[i + j + 1])); }
      i += n; out.push(c + ' ' + pts.join(' '));
    }
    return out.join(' ');
  }
  /* lengkung spakbor dari kanan ke kiri di atas roda */
  function lengkung(wx, wy, ra, yB) {
    return ['L', wx + ra, yB, 'C', wx + ra, wy - ra * 0.55, wx + ra * 0.55, wy - ra, wx, wy - ra, 'C', wx - ra * 0.55, wy - ra, wx - ra, wy - ra * 0.55, wx - ra, yB];
  }
  var KELAS = {
    hatch: { x0: 14, x1: 187, wb: 44, wf: 154, wr: 15.5, yB: 73.5, roofY: 15, beltY: 41, hoodY: 47, cowlX: 133, aTop: 111, cTop: 34, tipe: 'hatch', tg: 12, pil: [80] },
    mpv: { x0: 9, x1: 191, wb: 42, wf: 156, wr: 15, yB: 73.5, roofY: 12, beltY: 39, hoodY: 45, cowlX: 145, aTop: 124, cTop: 22, tipe: 'box', tg: 5, pil: [102, 62], quarter: true },
    van: { x0: 7, x1: 192, wb: 40, wf: 158, wr: 15, yB: 73, roofY: 7, beltY: 38, hoodY: 41, cowlX: 160, aTop: 148, cTop: 13, tipe: 'box', tg: 2, pil: [120, 80], quarter: true },
    suv: { x0: 10, x1: 190, wb: 43, wf: 155, wr: 17, yB: 70.5, roofY: 11, beltY: 37, hoodY: 41, cowlX: 140, aTop: 120, cTop: 24, tipe: 'box', tg: 6, pil: [98], quarter: true, suv: true },
    sedan: { x0: 6, x1: 194, wb: 42, wf: 158, wr: 15.5, yB: 75, roofY: 20, beltY: 44, hoodY: 50, cowlX: 136, aTop: 112, cTop: 62, tipe: 'sedan', deckY: 45, deckX: 30, pil: [92] },
    sport: { x0: 8, x1: 193, wb: 42, wf: 156, wr: 16, yB: 76, roofY: 30, beltY: 48, hoodY: 56, cowlX: 120, aTop: 98, cTop: 62, tipe: 'fast', deckY: 52, deckX: 24, pil: [] },
    pikap: { x0: 8, x1: 190, wb: 40, wf: 156, wr: 15, yB: 72, roofY: 15, beltY: 40, hoodY: 44, cowlX: 158, aTop: 143, xc: 118, tipe: 'pikap', bedY: 44, pil: [] }
  };
  var BENTUK_BARU = {
    agya_ayla: ['hatch', { roofY: 13, x1: 184, aTop: 113, tg: 10 }],
    brio: ['hatch', { roofY: 16, tg: 15, hoodY: 48 }],
    airev: ['hatch', { x0: 32, x1: 170, wb: 58, wf: 142, wr: 14, roofY: 10, beltY: 40, hoodY: 44, cowlX: 146, aTop: 136, cTop: 34, tg: 3, pil: [], dua: true, ev: true }],
    binguoev: ['hatch', { x0: 22, x1: 180, wb: 50, wf: 150, roofY: 14, tg: 9, aTop: 116, cowlX: 136, ev: true, bulat: true }],
    cloudev: ['hatch', { x0: 12, x1: 188, roofY: 11, tg: 6, aTop: 122, cowlX: 144, hoodY: 44, ev: true, pil: [90] }],
    mini_hatch: ['hatch', { x0: 22, x1: 180, wb: 50, wf: 152, roofY: 17, tg: 5, aTop: 112, cowlX: 132, hoodY: 46, atapKontras: true }],
    calya_sigra: ['mpv', { x0: 12, x1: 188, wr: 14.5, roofY: 13, beltY: 40, hoodY: 46 }],
    avanza_mpv: ['mpv', {}],
    ertiga: ['mpv', { roofY: 13.5, tg: 9, aTop: 122, hoodY: 46 }],
    xpander: ['mpv', { wr: 16, yB: 72, roofY: 11, beltY: 38, hoodY: 42, rail: true, clad: true }],
    stargazer: ['mpv', { roofY: 14, tg: 11, aTop: 120, cowlX: 143, hoodY: 46, drl: true }],
    innova_reborn: ['mpv', { roofY: 11, x1: 192, hoodY: 44 }],
    innova_zenix: ['mpv', { wr: 16, yB: 72, roofY: 11, beltY: 37.5, hoodY: 42, tg: 7, rail: true, clad: true }],
    luxvan: ['van', { roofY: 6, beltY: 39, cowlX: 158, aTop: 145, mewah: true, grilleBesar: true }],
    hiace: ['van', { x0: 5, x1: 194, wb: 36, wf: 160, roofY: 8, beltY: 39, cowlX: 172, aTop: 165, hoodY: 42, pil: [134, 98, 62] }],
    staria: ['van', { roofY: 9, beltY: 41, cowlX: 162, aTop: 140, hoodY: 44, tg: 3, drl: true, pil: [118] }],
    compact_suv: ['suv', { x0: 12, x1: 188, wr: 16.5, roofY: 13, beltY: 38, hoodY: 43, rail: true, clad: true }],
    coupe_suv: ['suv', { x0: 12, x1: 188, wr: 16.5, roofY: 15, beltY: 39, hoodY: 44, tg: 24, cTop: 36, clad: true, drl: true }],
    ioniq5: ['suv', { x0: 14, x1: 186, wb: 40, wf: 158, wr: 17, roofY: 14, beltY: 40, hoodY: 45, tg: 10, cowlX: 136, aTop: 112, ev: true, clad: true }],
    lsuv: ['suv', { rail: true, clad: true }],
    fortuner: ['suv', { roofY: 9, beltY: 36, hoodY: 39, rail: true, clad: true, grilleBesar: true }],
    pajerosport: ['suv', { roofY: 10, beltY: 37, hoodY: 40, tg: 8, rail: true, clad: true, drl: true }],
    flagship_suv: ['suv', { x0: 6, x1: 194, wb: 40, wf: 160, wr: 17.5, roofY: 8, beltY: 36, hoodY: 38, rail: true, mewah: true, grilleBesar: true }],
    urus_suv: ['suv', { wr: 18, yB: 72, roofY: 17, beltY: 41, hoodY: 47, tg: 26, cTop: 40, aTop: 112, cowlX: 132, sport: true }],
    rolls_suv: ['suv', { x0: 5, x1: 195, wb: 40, wf: 162, wr: 18, roofY: 8, beltY: 37, hoodY: 38, tg: 2, mewah: true, grilleBesar: true }],
    g63: ['suv', { x0: 14, x1: 186, wb: 44, wf: 152, wr: 17, roofY: 7, beltY: 37, hoodY: 38, cowlX: 136, aTop: 130, tg: 0, kotak: true, flare: true }],
    jimny: ['suv', { x0: 28, x1: 174, wb: 50, wf: 146, wr: 16, roofY: 10, beltY: 38, hoodY: 40, cowlX: 132, aTop: 126, tg: 0, kotak: true, flare: true, pil: [] }],
    hilux_dc: ['pikap', { x0: 6, x1: 192, wb: 36, wf: 158, wr: 17, yB: 69, roofY: 11, beltY: 37, hoodY: 40, cowlX: 152, aTop: 136, xc: 92, bedY: 41, dc: true, clad: true, pil: [118] }],
    granmax: ['pikap', { cowlX: 170, aTop: 160, hoodY: 41, xc: 120, roofY: 14, semi: true }],
    carry: ['pikap', { cowlX: 168, aTop: 160, hoodY: 41, xc: 118, roofY: 13, semi: true }],
    l300: ['pikap', { cowlX: 172, aTop: 164, hoodY: 40, xc: 120, roofY: 13, semi: true }],
    traga: ['pikap', { cowlX: 170, aTop: 162, hoodY: 40, xc: 124, roofY: 11, semi: true, wr: 15.5 }],
    hilux_rangga: ['pikap', { xc: 116, wr: 16, yB: 70, roofY: 13, beltY: 38, hoodY: 42, cowlX: 154, aTop: 140 }],
    triton_sc: ['pikap', { xc: 116, wr: 16.5, yB: 70, roofY: 12, beltY: 38, hoodY: 41, cowlX: 154, aTop: 139 }],
    sedan_sport: ['sedan', { roofY: 21, cTop: 60, aTop: 110, drl: true }],
    sedan_exec: ['sedan', { roofY: 18, cTop: 58, deckY: 43, aTop: 114, cowlX: 138, mewah: true, grilleBesar: true }],
    rolls_sedan: ['sedan', { x0: 3, x1: 197, wb: 36, wf: 162, wr: 17, yB: 73, roofY: 14, beltY: 42, hoodY: 45, deckY: 42, cTop: 50, cowlX: 142, aTop: 120, mewah: true, grilleBesar: true, pil: [96] }],
    taycan_ev: ['sedan', { wr: 16.5, yB: 76, roofY: 24, beltY: 47, hoodY: 55, cTop: 68, deckX: 22, deckY: 49, aTop: 104, cowlX: 128, ev: true, sport: true }],
    gr86: ['sport', { roofY: 28, cTop: 64, aTop: 100, cowlX: 122, hoodY: 55 }],
    porsche911: ['sport', { x0: 16, x1: 186, wb: 44, wf: 152, roofY: 26, cTop: 56, aTop: 104, cowlX: 126, hoodY: 57, deckY: 50, deckX: 26, bulat: true }],
    gt_euro: ['sport', { x0: 6, x1: 194, wb: 40, wf: 158, roofY: 28, cTop: 58, aTop: 96, cowlX: 116, hoodY: 54, mewah: true }],
    ferrari_mid: ['sport', { roofY: 34, beltY: 50, hoodY: 60, cowlX: 132, aTop: 108, cTop: 72, deckY: 52, deckX: 18, mid: true }],
    bus_coach: ['van', { x0: 3, x1: 197, wb: 42, wf: 158, wr: 14, yB: 72, roofY: 5, beltY: 41, hoodY: 52, cowlX: 192, aTop: 188, cTop: 10, tg: 1, pil: [166, 134, 102, 70, 38], bus: true }],
    lambo_mid: ['sport', { roofY: 36, beltY: 52, hoodY: 61, cowlX: 136, aTop: 104, cTop: 76, deckY: 50, deckX: 16, mid: true, tajam: true }]
  };
  function carGen(id, a) {
    var e = BENTUK_BARU[id]; if (!e) return;
    var p = {}, b = KELAS[e[0]], k;
    for (k in b) p[k] = b[k];
    for (k in e[1]) p[k] = e[1][k];
    var x0 = p.x0, x1 = p.x1, wb = p.wb, wf = p.wf, wr = p.wr, wy = 82 - wr, yB = p.yB, rY = p.roofY, bY = p.beltY, hY = p.hoodY, cX = p.cowlX, aT = p.aTop, ra = wr + 3, tp = p.tipe;
    var bYr = bY - (tp === 'sport' || tp === 'sedan' ? 1.5 : 1);
    var bd = ['M', x0 + 4, yB, 'C', x0 + 1, yB, x0 - 0.5, yB - 2.5, x0 - 0.5, yB - 6];
    var gRb, gRt, cTop = p.cTop;
    if (tp === 'pikap') {
      var xc = p.xc, bdY = p.bedY;
      bd = bd.concat(['L', x0, bdY + 1.5, 'C', x0, bdY, x0 + 1, bdY - 0.5, x0 + 2.5, bdY - 0.5, 'L', xc - 1, bdY - 0.5, 'L', xc, rY + 4,
        'C', xc, rY + 1, xc + 2, rY, xc + 5, rY, 'C', xc + (aT - xc) * 0.5, rY - 1, aT - 6, rY - 0.6, aT, rY + 1]);
      gRb = [xc + 4, bY]; gRt = [xc + 4.5, rY + 3.4];
      a.bedLine = [x0 + 3, bdY + 5, xc - 3, bdY + 5];
    } else if (tp === 'sedan' || tp === 'fast') {
      var dY = p.deckY, dX = x0 + p.deckX;
      bd = bd.concat(['L', x0 - 0.3, dY + 5, 'C', x0, dY + 1, x0 + 2, dY, x0 + 6, dY - 0.3]);
      if (tp === 'sedan') bd = bd.concat(['L', dX, dY - 1.6, 'C', dX + 8, dY - 3.5, cTop - 10, rY + 4, cTop, rY]);
      else bd = bd.concat(['C', dX, dY - 1.5, cTop - 22, rY + 9, cTop, rY]);
      bd = bd.concat(['C', cTop + (aT - cTop) * 0.35, rY - 2.2, aT - (aT - cTop) * 0.25, rY - 2, aT, rY + 0.6]);
      gRb = [tp === 'sedan' ? dX + 12 : dX + 18, bYr]; gRt = [cTop + 4, rY + 3.4];
    } else {
      var tg = p.tg;
      bd = bd.concat(['L', x0 - 0.3, bYr + 4, 'C', x0, bYr - 2, x0 + tg * 0.5, rY + 9, x0 + tg, rY + 2.5,
        'C', x0 + tg + 1, rY + 0.5, x0 + tg + 3, rY - 0.3, x0 + tg + 6, rY - 0.4,
        'C', x0 + tg + (aT - x0 - tg) * 0.4, rY - 1.6, aT - 16, rY - 1.4, aT, rY + 0.8]);
      if (p.quarter) { gRb = [x0 + 3 + tg * 0.55, bYr]; gRt = [x0 + tg + 5, rY + 3.6]; }
      else { gRb = [x0 + tg + 10 + (cTop - 34) * 0.3, bYr]; gRt = [x0 + tg + 10, rY + 3.6]; }
    }
    /* kaca depan, kap, hidung, bumper, lalu bawah bodi dengan lengkung spakbor */
    var kot = !!p.kotak;
    if (p.bus) bd = bd.concat(['C', aT + 2, rY + 1, x1 + 0.5, rY + 6, x1 + 0.6, rY + 12, 'L', x1 + 1, hY - 2, 'C', x1 + 1, hY - 0.6, x1 + 0.6, hY, x1 - 0.5, hY,
      'C', x1, hY + 0.4, x1 + 0.8, hY + 3, x1 + 1, hY + 7,
      'L', x1 + 1.2, yB - 6, 'C', x1 + 1.2, yB - 2, x1, yB, x1 - 4, yB]);
    else bd = bd.concat(['C', aT + (cX - aT) * 0.35, rY + (kot ? 3 : 2.4), cX - (kot ? 2 : 4), bY - (kot ? 3 : 5), cX, bY - 0.8,
      'C', cX + 12, bY + 0.6, x1 - 18, hY - 1.4, x1 - 6, hY,
      'C', x1 - 1.6, hY + 0.4, x1 + 0.8, hY + 3, x1 + 1, hY + 7,
      'L', x1 + 1.2, yB - 6, 'C', x1 + 1.2, yB - 2, x1, yB, x1 - 4, yB]);
    bd = bd.concat(lengkung(wf, wy, ra, yB), lengkung(wb, wy, ra, yB), ['L', x0 + 4, yB, 'Z']);
    a.body = dP(bd);
    /* rumah kaca (DLO) */
    var gi = 3.4;
    a.glass = dP(['M', gRb[0], gRb[1], 'C', gRb[0] + 0.6, gRb[1] - 5, gRt[0] - 3, gRt[1] + 4, gRt[0], gRt[1],
      'C', gRt[0] + (aT - gRt[0]) * 0.4, rY + gi - 1.4, aT - 14, rY + gi - 1.2, aT - 3.2, rY + gi,
      'L', cX - 5.5, bY, 'Z']);
    a.floatD = (tp === 'box' && p.quarter) ? dP(['M', gRb[0], gRb[1], 'C', gRb[0] + 0.6, gRb[1] - 5, gRt[0] - 3, gRt[1] + 4, gRt[0], gRt[1], 'L', gRt[0] + 7, gRt[1] - 0.3, 'L', gRb[0] + 8, gRb[1], 'Z']) : undefined;
    a.pillars = (p.pil || []).map(function (x, i) { return [x, rY + gi - 1.5, i === 0 ? 3.6 : 3.2, bY - rY - gi + 1.8]; });
    if (tp === 'pikap' && p.dc) a.pillars = [[(p.xc + cX) / 2 - 6, rY + gi - 1.5, 3.4, bY - rY - gi + 1.8]];
    a.crease = dP(['M', x0 + 2, bYr + 6.5, 'C', wb + 24, bYr + 5.6, wf - 24, bY + 4.6, x1 - 8, hY + 2.6]);
    a.wb = wb; a.wf = wf; a.wy = wy; a.wr = wr;
    a.head = [x1 - 16, hY + 1.6, 14, 5]; a.tail = [x0 - 0.5, (tp === 'pikap' ? p.bedY : bYr) - 1.5, 7, 9];
    a.mirror = p.bus ? [x1 - 2, rY + 16] : [cX - 3, bY - 1.5]; a.drvY = bY - 3; a.drvX = Math.min(cX - 24, aT + 4); a.paxX = tp === 'pikap' ? (p.dc ? a.drvX - 34 : a.drvX - 14) : a.drvX - 42;
    a.handles = tp === 'pikap' ? [[cX - 30, bY + 4.5]].concat(p.dc ? [[cX - 62, bY + 4.5]] : []) : (p.dua ? [[cX - 32, bY + 4.5]] : [[cX - 34, bY + 4.5], [cX - 74, bY + 4.5]]);
    a.premium = { tipe: tp, x0: x0, x1: x1, rY: rY, bY: bY, bYr: bYr, cX: cX, aT: aT, hY: hY, yB: yB, ra: ra, rail: !!p.rail, mewah: !!p.mewah, clad: !!p.clad, flare: !!p.flare,
      ev: !!p.ev, sport: !!(p.sport || tp === 'sport'), mid: !!p.mid, drl: !!p.drl, grille: !!p.grilleBesar, semi: !!p.semi, dc: !!p.dc, xc: p.xc, bedY: p.bedY, deckY: p.deckY, atapKontras: !!p.atapKontras, gRb: gRb, tajam: !!p.tajam, bulat: !!p.bulat, kotak: kot, suv: !!b.suv };
    a.headStyle = 'premium'; a.tailStyle = 'premium';
    ['drlBar', 'cPillarAccent', 'sideMolding', 'chromeGrille', 'clad', 'cladding', 'flare', 'step', 'exhaust', 'bumperF', 'teralis', 'bedWall', 'roofRail', 'rollbar', 'spoiler', 'chromeTrim'].forEach(function (f) { delete a[f]; });
    if (tp !== 'pikap') delete a.bedLine;
    if (a.spare) a.spare = [x0 - 6, bYr - 4, 7, 24];
    return a;
  }
  /* P501: bentuk mobil dikembalikan ke desain sebelum P498 (generator tidak dipakai) */
  var PAKAI_BENTUK_BARU = false;
  if (PAKAI_BENTUK_BARU) Object.keys(BENTUK_BARU).forEach(function (id) { if (ARCH[id]) carGen(id, ARCH[id]); });
  /* truk kabin datar (cab-over) + boks barang */
  (function (a) {
    if (!a) return;
    var wb = 46, wf = 172, wr = 12.5, wy = 82 - wr, yB = 71.5, ra = wr + 2.6, xc = 150, x1 = 194;
    a.body = dP(['M', 3, 3, 'L', xc - 3, 3, 'L', xc - 3, 60, 'L', xc + 1, 60, 'L', xc + 1, 16, 'C', xc + 1, 12, xc + 4, 10, xc + 8, 10, 'L', x1 - 12, 10,
      'C', x1 - 6, 10, x1 - 4, 12, x1 - 3, 16, 'L', x1, 35, 'C', x1 + 1, 39, x1 + 1, 43, x1 + 1, 47, 'L', x1 + 1, yB - 4, 'C', x1 + 1, yB - 1, x1 - 1, yB, x1 - 4, yB]
      .concat(lengkung(wf, wy, ra, yB), ['L', xc + 1, yB, 'L', xc + 1, 63, 'L', 3, 63, 'Z']));
    a.glass = dP(['M', xc + 6, 34, 'L', xc + 6.5, 16, 'C', xc + 7, 14.5, xc + 9, 14, xc + 11, 14, 'L', x1 - 11, 14, 'C', x1 - 8, 14, x1 - 6.5, 15, x1 - 6, 17, 'L', x1 - 3, 34, 'Z']);
    a.pillars = [[xc + 24, 14, 2.6, 20]]; a.floatD = undefined;
    a.crease = dP(['M', xc + 3, 40, 'L', x1 - 1, 40]);
    a.wb = wb; a.wf = wf; a.wy = wy; a.wr = wr;
    a.head = [x1 - 9, 52, 9, 5]; a.tail = [2, 50, 3, 8]; a.mirror = [x1 + 2, 22]; a.handles = [[xc + 10, 39]];
    a.drvX = x1 - 18; a.drvY = 30; a.paxX = xc + 13;
    a.premium = { tipe: 'truk', x0: 3, x1: x1, rY: 10, bY: 34, bYr: 34, cX: x1 - 3, aT: x1 - 6, hY: 50, yB: yB, ra: ra, gRb: [xc + 6, 34], grille: true, xc: xc };
    a.headStyle = 'premium'; a.tailStyle = 'premium';
    ['bumperF', 'bedWall', 'drlBar'].forEach(function (f) { delete a[f]; });
  })(PAKAI_BENTUK_BARU ? ARCH.hino_box : null);

  function detailTruk(sp, w, o, OP) {
    var P = OP.P, C = OP.C, L = OP.L, D = OP.D, lg = OP.lg, q = sp.premium, x1 = q.x1, yb = q.yB, xc = q.xc;
    o.push({ k: 'g', clip: sp.body, ops: [P(D(['M', xc, 9, 'L', 200, 9, 'L', 200, 13, 'L', xc, 13, 'Z']), 'rgba(255,255,255,0.3)')] });
    o.push(P(D(['M', x1 - 1, 44, 'L', x1 + 1.4, 44.4, 'L', x1 + 1.4, 58, 'L', x1 - 1, 58, 'Z']), lg(x1 - 1, 0, x1 + 1.4, 0, [[0, '#94a3b8'], [0.5, '#f8fafc'], [1, '#64748b']]), '#334155', 0.4));
    for (var k = 0; k < 5; k++) o.push(L(x1 - 1, 45.5 + k * 2.6, x1 + 1.4, 45.7 + k * 2.6, '#475569', 0.5));
    o.push(P(D(['M', x1 - 10, 51.5, 'L', x1 + 1.2, 51.8, 'L', x1 + 1.2, 56.4, 'L', x1 - 10, 56.2, 'Z']), lg(0, 51, 0, 57, [[0, '#1e293b'], [1, '#020617']]), '#0b0d10', 0.5));
    o.push(L(x1 - 8.6, 52.6, x1 + 0.4, 52.8, '#e0f2fe', 1));
    o.push(P(D(['M', x1 - 6, yb - 6, 'L', x1 + 2, yb - 6, 'L', x1 + 2, yb, 'L', x1 - 6, yb, 'Z']), '#1f2937'));
    o.push(P(D(['M', xc + 6, yb - 5, 'L', xc + 16, yb - 5, 'L', xc + 16, yb - 2.5, 'L', xc + 6, yb - 2.5, 'Z']), '#9ca3af', '#374151', 0.4));
    o.push(L(x1 - 2, 18, x1 + 4, 16, '#111827', 1.2)); o.push(L(x1 - 1, 30, x1 + 4, 28, '#111827', 1));
    o.push(P(D(['M', x1 + 2.5, 15, 'L', x1 + 6, 15, 'L', x1 + 6, 30, 'L', x1 + 2.5, 30, 'Z']), '#111827', '#475569', 0.5));
    o.push(L(xc + 9, 39.5, xc + 16, 39.5, '#cbd5e1', 1.2));
    o.push(L(xc + 1.2, 18, xc + 1.2, 60, 'rgba(15,23,42,0.4)', 0.8));
    o.push(P(D(['M', 1.5, 49, 'L', 5, 49, 'L', 5, 58, 'L', 1.5, 58, 'Z']), '#dc2626', '#450a0a', 0.5));
    return o;
  }
  /* P502: POLES KUALITAS — bentuk bodi asli tidak diubah; hanya menambah kilap cat, pantulan, list kaca, spion, gagang krom, kilau lampu */
  var POLES = true;
  function detailPoles(sp, w) {
    var OP = g.KK_MOTOR_DESAIN && g.KK_MOTOR_DESAIN._ops; if (!OP || sp.premium || !POLES) return null;
    var P = OP.P, C = OP.C, L = OP.L, D = OP.D, lg = OP.lg, o = [];
    var b = bboxD(sp.body), gk = bboxD(sp.glass), belt = gk.y1, wy = sp.wy, krom = !!sp.chromeWin;
    /* kilap cat studio otomotif halus (tanpa garis belang plastik): highlight atap, refleksi bahu lembut, bayangan rocker bawah, bevel lekuk fender */
    o.push({ k: 'g', clip: sp.body, ops: [
      P(D(['M', 0, b.y0 - 2, 'L', 200, b.y0 - 2, 'L', 200, b.y0 + 3.2, 'L', 0, b.y0 + 3.2, 'Z']), lg(0, b.y0, 0, b.y0 + 3.5, [[0, 'rgba(255,255,255,0.38)'], [1, 'rgba(255,255,255,0)']])),
      P(D(['M', 0, belt + 1, 'L', 200, belt, 'L', 200, belt + 9, 'L', 0, belt + 10, 'Z']), lg(0, belt, 0, belt + 10, [[0, 'rgba(255,255,255,0.22)'], [0.45, 'rgba(255,255,255,0.04)'], [1, 'rgba(0,0,0,0)']])),
      P(D(['M', 0, wy - 7, 'L', 200, wy - 7, 'L', 200, 90, 'L', 0, 90, 'Z']), lg(0, wy - 7, 0, wy + 4, [[0, 'rgba(0,0,0,0)'], [0.55, 'rgba(2,6,23,0.16)'], [1, 'rgba(2,6,23,0.44)']])),
      P(D(['M', gk.x0 + gk.w * 0.56, 0, 'L', gk.x0 + gk.w * 0.68, 0, 'L', gk.x0 + gk.w * 0.44, 90, 'L', gk.x0 + gk.w * 0.32, 90, 'Z']), 'rgba(255,255,255,0.07)')
    ] });
    /* bevel lekuk spakbor logam (di-clip ke bodi agar rapi pada supercar & truk) */
    var fOps = [];
    [sp.wb, sp.wf].forEach(function (wx) {
      var rF = sp.wr + 5.2;
      fOps.push(P(D(['M', wx - rF, sp.wy - 2, 'C', wx - rF, sp.wy - rF, wx + rF, sp.wy - rF, wx + rF, sp.wy - 2]), 'none', 'rgba(255,255,255,0.34)', 0.9));
      fOps.push(P(D(['M', wx - (rF - 1), sp.wy - 1, 'C', wx - (rF - 1), sp.wy - (rF - 1), wx + (rF - 1), sp.wy - (rF - 1), wx + (rF - 1), sp.wy - 1]), 'none', 'rgba(15,23,42,0.28)', 0.7));
    });
    o.push({ k: 'g', clip: sp.body, ops: fOps });
    o.push(P(sp.body, 'none', 'rgba(255,255,255,0.18)', 0.45));
    /* siluet sandaran kepala kursi (interior kabin) halus di balik kaca film */
    if (!sp.boxTruk && gk.w > 28) {
      o.push({ k: 'g', clip: sp.glass, ops: [
        P(D(['M', gk.x1 - 26, belt + 2, 'L', gk.x1 - 23, belt - 11, 'C', gk.x1 - 22, belt - 13, gk.x1 - 17, belt - 13, gk.x1 - 16, belt - 10, 'L', gk.x1 - 18, belt + 2, 'Z']), 'rgba(15,23,42,0.58)'),
        gk.w > 54 ? P(D(['M', gk.x0 + 22, belt + 2, 'L', gk.x0 + 25, belt - 10, 'C', gk.x0 + 26, belt - 12, gk.x0 + 31, belt - 12, gk.x0 + 32, belt - 9, 'L', gk.x0 + 30, belt + 2, 'Z']), 'rgba(15,23,42,0.52)') : L(0, 0, 0, 0, 'none', 0)
      ] });
    }
    /* list kaca bawah (krom untuk mobil mewah, hitam glossy lainnya) */
    o.push(L(gk.x0 + 2, belt + 0.8, gk.x1 - 3, belt + 0.8, krom ? '#e5e7eb' : 'rgba(15,23,42,0.85)', krom ? 1 : 0.9));
    o.push(L(gk.x0 + 2, belt + 1.6, gk.x1 - 3, belt + 1.6, 'rgba(255,255,255,0.22)', 0.4));
    /* spion bodi warna + sein */
    if (sp.mirror) {
      var mx = sp.mirror[0], my = sp.mirror[1];
      o.push(P(D(['M', mx - 2, my + 3.4, 'L', mx + 0.5, my + 1, 'L', mx + 2.6, my + 3.6, 'Z']), '#111827'));
      o.push(P(D(['M', mx - 4.6, my - 0.6, 'C', mx - 4.2, my - 3.8, mx + 4.6, my - 4, mx + 5.4, my - 0.8, 'C', mx + 5.4, my + 1.8, mx - 3, my + 2.2, mx - 4.6, my - 0.6, 'Z']), lg(0, my - 4, 0, my + 2, [[0, geserHex(w, 45)], [0.6, w], [1, geserHex(w, -45)]]), '#1f2937', 0.5));
      o.push(L(mx - 3, my + 1, mx + 4.4, my + 0.6, '#f59e0b', 0.8));
    }
    /* gagang pintu krom */
    (sp.handles || []).forEach(function (hd) {
      o.push(P(D(['M', hd[0], hd[1] + 1, 'C', hd[0], hd[1] - 0.2, hd[0] + 6.5, hd[1] - 0.4, hd[0] + 6.5, hd[1] + 0.8, 'C', hd[0] + 6.5, hd[1] + 2, hd[0], hd[1] + 2.2, hd[0], hd[1] + 1, 'Z']), lg(0, hd[1], 0, hd[1] + 2, [[0, '#f8fafc'], [1, '#94a3b8']]), 'rgba(15,23,42,0.6)', 0.3));
    });
    /* antena sirip hiu atap (hanya mobil standar, bukan supercar/Rolls-Royce/pikap/truk) */
    if (!sp.bedLine && !sp.boxTruk && !sp.noFin) {
      var afx = b.x0 + 22;
      o.push(P(D(['M', afx, b.y0 - 0.2, 'C', afx + 1, b.y0 - 3.8, afx + 4, b.y0 - 4.2, afx + 6.8, b.y0 - 0.4, 'Z']), '#111827', '#0b0d10', 0.3));
    }
    o.push(P(D(['M', gk.x1 - 15, belt - 0.6, 'C', gk.x1 - 12, belt - 4.2, gk.x1 - 7, belt - 4.4, gk.x1 - 4, belt - 0.8, 'Z']), 'rgba(15,23,42,0.55)'));
    o.push(L(gk.x1 - 12.5, belt - 3.6, gk.x1 - 10, belt - 0.8, 'rgba(30,41,59,0.75)', 1.2));
    o.push(L(gk.x1 - 11, belt - 1.1, gk.x1 - 2.5, belt - 2.4, '#0f172a', 0.9));
    /* kilau lensa lampu depan bi-LED / bulat halo / piksel & lampu belakang 3D (bersih tanpa garis kartun cokelat) */
    if (sp.head) {
      var h = sp.head, hx0 = h[0], hy0 = h[1], hw = h[2], hh = Math.max(3.6, h[3]);
      if (sp.headStyle === 'bulat' || sp.roundHead) {
        var rB = Math.max(3.0, Math.min(4.8, Math.max(hw, hh) * 0.48));
        var cxB = hx0 + hw - rB + 0.8, cyB = hy0 + hh * 0.5;
        o.push(C(cxB, cyB, rB + 0.7, '#0f172a', '#475569', 0.5));
        o.push(C(cxB, cyB, rB, OP.rg(cxB - 0.8, cyB - 0.8, rB, [[0, '#ffffff'], [0.55, '#e0f2fe'], [1, '#64748b']])));
        o.push(C(cxB, cyB, rB * 0.82, 'none', '#f0f9ff', 0.75));
      } else if (sp.headStyle === 'piksel') {
        o.push(P(D(['M', hx0, hy0, 'L', hx0 + hw + 1, hy0, 'L', hx0 + hw + 1, hy0 + hh, 'L', hx0, hy0 + hh, 'Z']), '#0b0d10', '#475569', 0.4));
        for (var pk = 0; pk < 4; pk++) o.push(P(D(['M', hx0 + 0.8 + pk * (hw / 4), hy0 + 0.9, 'L', hx0 + (pk + 0.78) * (hw / 4), hy0 + 0.9, 'L', hx0 + (pk + 0.78) * (hw / 4), hy0 + hh - 0.9, 'L', hx0 + 0.8 + pk * (hw / 4), hy0 + hh - 0.9, 'Z']), '#e0f2fe', '#38bdf8', 0.3));
      } else {
        o.push(P(D(['M', hx0, hy0 + hh * 0.35, 'C', hx0 + hw * 0.3, hy0 - 0.5, hx0 + hw * 0.75, hy0 - 0.7, hx0 + hw + 1.2, hy0 + 0.1, 'L', hx0 + hw + 1.2, hy0 + hh * 0.85, 'C', hx0 + hw * 0.6, hy0 + hh + 0.6, hx0 + hw * 0.25, hy0 + hh + 0.4, hx0, hy0 + hh * 0.35, 'Z']), lg(0, hy0, 0, hy0 + hh, [[0, '#334155'], [1, '#020617']]), '#0f172a', 0.45));
        o.push(L(hx0 + 1, hy0 + hh * 0.28, hx0 + hw + 0.6, hy0 + 0.5, '#f0f9ff', 1.25));
        o.push(C(hx0 + 1.8, hy0 + hh * 0.56, 0.95, '#f59e0b', '#7c2d12', 0.2));
        o.push(C(hx0 + hw - 2.4, hy0 + hh * 0.6, 1.4, OP.rg(hx0 + hw - 2.7, hy0 + hh * 0.5, 1.45, [[0, '#ffffff'], [0.6, '#bae6fd'], [1, '#38bdf8']]), '#475569', 0.3));
        if (hw > 9) o.push(C(hx0 + hw - 6, hy0 + hh * 0.64, 1.2, OP.rg(hx0 + hw - 6.3, hy0 + hh * 0.55, 1.2, [[0, '#ffffff'], [1, '#93c5fd']]), '#475569', 0.25));
      }
    }
    /* gril intake bawah & lampu kabut depan untuk mobil non-sultan (sultan memakai detail presisi sendiri) */
    if (!sp.boxTruk && sp.head && !sp.sultanId) {
      var gyB = wy - 10;
      if (!sp.ev) {
        o.push(P(D(['M', b.x1 - 12, gyB, 'L', b.x1 - 0.5, gyB - 0.4, 'L', b.x1 - 1, gyB + 5.2, 'L', b.x1 - 10.5, gyB + 5.5, 'Z']), '#0b0d10', '#334155', 0.4));
        for (var gm = 0; gm < 3; gm++) o.push(L(b.x1 - 10 + gm * 3.0, gyB + 0.6, b.x1 - 9 + gm * 3.0, gyB + 4.8, '#334155', 0.5));
      } else {
        o.push(L(b.x1 - 11, gyB + 2.4, b.x1 - 1, gyB + 2.2, '#38bdf8', 0.9));
      }
      o.push(C(b.x1 - 13.5, gyB + 2.6, 1.4, '#f8fafc', '#1e293b', 0.5));
    }
    if (sp.tail) {
      var t = sp.tail, tx0 = t[0], ty0 = t[1], tw0 = t[2], th0 = t[3];
      if (sp.tailStyle === 'boomerang') {
        o.push(P(D(['M', tx0 - 0.5, ty0 - 3, 'L', tx0 + 3.2, ty0 - 3, 'L', tx0 + 3.2, ty0 + th0 - 2.2, 'L', tx0 + tw0 + 1.5, ty0 + th0 - 2.2, 'L', tx0 + tw0 + 1.5, ty0 + th0 + 0.8, 'L', tx0 - 0.5, ty0 + th0 + 0.8, 'Z']), lg(tx0, 0, tx0 + tw0, 0, [[0, '#7f1d1d'], [0.5, '#ef4444'], [1, '#fca5a5']]), '#450a0a', 0.4));
        o.push(L(tx0 + 1.2, ty0 - 2, tx0 + 1.2, ty0 + th0 - 1, '#fee2e2', 0.75));
      } else if (sp.tailStyle === 'vert') {
        o.push(P(D(['M', tx0 - 0.5, ty0 - 2.5, 'L', tx0 + Math.max(3.8, tw0 * 0.65), ty0 - 2.5, 'L', tx0 + Math.max(3.8, tw0 * 0.65), ty0 + th0 + 3.5, 'L', tx0 - 0.5, ty0 + th0 + 3.5, 'Z']), lg(tx0, 0, tx0 + tw0, 0, [[0, '#7f1d1d'], [0.5, '#ef4444'], [1, '#fca5a5']]), '#450a0a', 0.4));
        o.push(L(tx0 + 1.2, ty0 - 1, tx0 + 1.2, ty0 + th0 + 1, '#fee2e2', 0.75));
        o.push(L(tx0 + 0.6, ty0 + th0 + 1.4, tx0 + Math.max(3.2, tw0 * 0.55), ty0 + th0 + 1.4, '#f8fafc', 0.7));
      } else {
        o.push(P(D(['M', tx0, ty0, 'L', tx0 + tw0 + 1.5, ty0, 'L', tx0 + tw0 + 1.5, ty0 + th0, 'L', tx0, ty0 + th0, 'Z']), lg(tx0, 0, tx0 + tw0, 0, [[0, '#7f1d1d'], [0.5, '#ef4444'], [1, '#fca5a5']]), '#450a0a', 0.4));
        o.push(L(tx0 + 0.6, ty0 + th0 * 0.30, tx0 + tw0 + 1.0, ty0 + th0 * 0.30, '#fee2e2', 0.85));
        o.push(L(tx0 + 0.8, ty0 + th0 * 0.68, tx0 + tw0 + 0.6, ty0 + th0 * 0.68, '#f8fafc', 0.6));
      }
    }
    if (!sp.bedLine && !sp.boxTruk) {
      var y0 = sp.wy - 2.5, xa = sp.wb + sp.wr + 5, xb = sp.wf - sp.wr - 5;
      if (xb - xa > 20) {
        o.push({ k: 'g', clip: sp.body, ops: [
          P(D(['M', xa, y0, 'L', xb, y0, 'L', xb, y0 + 6, 'L', xa, y0 + 6, 'Z']), lg(0, y0, 0, y0 + 6, [[0, 'rgba(15,23,42,0.55)'], [1, 'rgba(2,6,23,0.85)']])),
          L(xa, y0 + 0.4, xb, y0 + 0.4, 'rgba(255,255,255,0.3)', 0.5),
          L(xa + 4, sp.wy - 11, xb - 4, sp.wy - 12, 'rgba(255,255,255,0.3)', 0.6),
          L(xa + 4, sp.wy - 10.2, xb - 4, sp.wy - 11.2, 'rgba(15,23,42,0.22)', 0.6)
        ] });
      }
    }
    /* P502: detail tambahan — tutup tangki, lampu samping, wiper, lubang kunci, ujung knalpot, reflektor, sil karet kaca */
    o.push(P(sp.glass, 'none', 'rgba(2,6,23,0.9)', 0.6));
    o.push(P(D(['M', sp.wb + sp.wr - 2, belt + 4.5, 'L', sp.wb + sp.wr + 4, belt + 4.5, 'L', sp.wb + sp.wr + 4, belt + 9.5, 'L', sp.wb + sp.wr - 2, belt + 9.5, 'Z']), 'none', 'rgba(15,23,42,0.2)', 0.4));
    o.push(P(D(['M', sp.wf + sp.wr + 2.5, sp.wy - 13, 'L', sp.wf + sp.wr + 6, sp.wy - 13.4, 'L', sp.wf + sp.wr + 6, sp.wy - 11.6, 'L', sp.wf + sp.wr + 2.5, sp.wy - 11.3, 'Z']), '#f59e0b', '#7c2d12', 0.3));
    if (sp.handles && sp.handles.length) { var hk = sp.handles[sp.handles.length - 1]; o.push(C(hk[0] + 8.5, hk[1] + 1, 0.55, '#94a3b8')); }
    if (!sp.ev && !sp.boxTruk) { o.push(P(D(['M', b.x0 + 4, b.y1 - 2.6, 'L', b.x0 + 10, b.y1 - 2.8, 'L', b.x0 + 10, b.y1 - 0.6, 'L', b.x0 + 4, b.y1 - 0.4, 'Z']), lg(0, b.y1 - 3, 0, b.y1, [[0, '#f4f4f5'], [1, '#52525b']]), '#27272a', 0.4)); }
    o.push(L(b.x0 + 1.2, b.y1 - 8, b.x0 + 1.2, b.y1 - 5, '#dc2626', 1.1));
    if (!sp.sultanId && sp.head && !sp.boxTruk) { var hf = sp.head; o.push(C(hf[0] + hf[2] - 3, Math.min(sp.wy - 4, hf[1] + hf[3] + 9), 1.3, '#f8fafc', '#334155', 0.4)); }
    if (sp.sultanId && SULTAN_PRO[sp.sultanId] && SULTAN_PRO[sp.sultanId].detail) {
      SULTAN_PRO[sp.sultanId].detail(o, w, OP, b, gk, belt, sp);
    } else {
      detailMerek(sp, w, OP, b, gk, belt, o);
    }
    return o;
  }
  /* P504: DETAIL MEREK ASLI — identitas visual spesifik tiap merek & model (gril, DRL, air intake, trim pilar, aksesori bodi) identik di Canvas & SVG */
  function detailMerek(sp, w, OP, b, gk, belt, o) {
    var P = OP.P, C = OP.C, L = OP.L, D = OP.D, lg = OP.lg;
    var id = String(sp.bid || ''), a = sp.a || '', wy = sp.wy, x0 = b.x0, x1 = b.x1, y0 = b.y0, y1 = b.y1;
    var h = sp.head, t = sp.tail;
    /* 1. LAMBORGHINI (Huracan EVO / Aventador SVJ / Urus): intake samping tajam sudut stealth, DRL & stop lamp huruf Y, splitter karbon, sayap SVJ */
    if (a === 'lambo_mid' || a === 'urus_suv' || id === 'huracanevo' || id === 'aventadorsvj' || id === 'urus19') {
      o.push(P(D(['M', sp.wb + 18, belt + 3, 'L', sp.wb + 32, belt + 1, 'L', sp.wb + 29, belt + 10, 'L', sp.wb + 16, belt + 11, 'Z']), '#18181b', 'rgba(255,255,255,0.22)', 0.45));
      o.push(L(sp.wb + 19, belt + 6.5, sp.wb + 29, belt + 5.2, geserHex(w, 28), 0.9));
      if (h) {
        o.push(L(h[0] + 2, h[1] + 1.8, h[0] + 9, h[1] + 1.8, '#f8fafc', 1.2));
        o.push(L(h[0] + 9, h[1] + 1.8, h[0] + 13, h[1] + 0.3, '#38bdf8', 0.9));
        o.push(L(h[0] + 9, h[1] + 1.8, h[0] + 13, h[1] + 3.3, '#38bdf8', 0.9));
      }
      if (t) {
        o.push(L(t[0] + 1, t[1] + 1.8, t[0] + 7, t[1] + 1.8, '#fca5a5', 1.0));
        o.push(L(t[0] + 7, t[1] + 1.8, t[0] + 10.5, t[1] + 0.4, '#ef4444', 0.85));
        o.push(L(t[0] + 7, t[1] + 1.8, t[0] + 10.5, t[1] + 3.2, '#ef4444', 0.85));
      }
      o.push(P(D(['M', x1 - 18, y1 - 2.2, 'L', x1 + 1.5, y1 - 1.5, 'L', x1 + 0.5, y1 + 0.5, 'L', x1 - 18, y1 + 0.3, 'Z']), '#111827'));
      o.push(P(D(['M', x0 + 1, y1 - 4.5, 'L', x0 + 14, y1 - 4.5, 'L', x0 + 14, y1, 'L', x0 + 1, y1, 'Z']), '#0b0d10'));
      if (id === 'aventadorsvj') {
        o.push(L(x0 + 6, y0 + 12, x0 + 6, y0 + 20, '#0f172a', 1.8));
        o.push(L(x0 + 14, y0 + 12, x0 + 14, y0 + 20, '#0f172a', 1.6));
        o.push(P(D(['M', x0 + 1, y0 + 10, 'L', x0 + 20, y0 + 11.5, 'L', x0 + 19, y0 + 14, 'L', x0 + 0.5, y0 + 12.6, 'Z']), '#111827', '#334155', 0.4));
      }
      return;
    }
    /* 2. FERRARI (F8 / 488 Pista / Portofino): Scuderia shield kuning, side intake aerodinamis tipis, twin round tail, striping Pista */
    if (id === 'ferrarif8' || id === 'ferrari488pista' || id === 'portofino19') {
      o.push(P(D(['M', sp.wb + 20, belt + 3.5, 'C', sp.wb + 25, belt + 2.5, sp.wb + 32, belt + 3.5, sp.wb + 35, belt + 7, 'L', sp.wb + 32, belt + 10.5, 'C', sp.wb + 27, belt + 9, sp.wb + 22, belt + 9.5, sp.wb + 19, belt + 10.5, 'Z']), '#18181b', 'rgba(255,255,255,0.22)', 0.4));
      o.push(P(D(['M', sp.wf - 18, belt + 4.5, 'L', sp.wf - 14.2, belt + 4.5, 'L', sp.wf - 16.1, belt + 8.4, 'Z']), '#facc15', '#713f12', 0.4));
      o.push(C(x0 + 4, belt + 5.5, 2.2, '#7f1d1d', '#ef4444', 0.9));
      o.push(C(x0 + 8.6, belt + 5.5, 1.9, '#7f1d1d', '#ef4444', 0.8));
      if (id === 'ferrari488pista') {
        o.push(L(x1 - 32, belt + 2.5, x1 - 5, belt + 6, '#f8fafc', 1.6));
        o.push(L(x1 - 32, belt + 4.0, x1 - 5, belt + 7.5, '#1d4ed8', 0.9));
      }
      return;
    }
    /* 3. MCLAREN 720S / AUDI R8 / BMW i8: sideblade & dihedral air channel */
    if (id === 'mclaren720s') {
      o.push(P(D(['M', sp.wb + 24, belt + 3, 'C', sp.wb + 38, belt + 1, sp.wf - 26, belt + 4, sp.wf - 18, belt + 12, 'L', sp.wf - 24, belt + 15, 'C', sp.wb + 40, belt + 11, sp.wb + 30, belt + 11, sp.wb + 22, belt + 12, 'Z']), '#0b0d10'));
      if (h) o.push(P(D(['M', h[0] - 2, h[1] - 1, 'L', h[0] + h[2] + 1, h[1] + 1, 'L', h[0] + h[2] - 2, h[1] + h[3] + 3, 'L', h[0] - 3, h[1] + h[3] + 1, 'Z']), '#090b0f'));
      return;
    }
    if (id === 'audir8_19') {
      o.push(P(D(['M', sp.wb + 16, y0 + 13, 'L', sp.wb + 27, y0 + 12, 'L', sp.wb + 31, y1 - 4, 'L', sp.wb + 19, y1 - 4, 'Z']), '#18181b', '#52525b', 0.5));
      return;
    }
    if (id === 'bmwi8_19') {
      o.push(P(D(['M', sp.wb + 18, y1 - 4, 'C', sp.wb + 44, y1 - 10, sp.wf - 34, y1 - 12, sp.wf - 14, y1 - 3, 'L', sp.wf - 16, y1, 'L', sp.wb + 16, y1, 'Z']), '#0ea5e9'));
      o.push(P(D(['M', sp.wb + 10, y0 + 13, 'L', sp.wb + 28, y0 + 9, 'L', sp.wb + 32, belt + 2, 'L', sp.wb + 14, belt + 3, 'Z']), '#0f172a'));
      return;
    }
    /* 4. PORSCHE (911 / 718 Cayman / Taycan / Panamera / Macan): 4-point LED DRL + full-width rear light bar */
    if (a === 'porsche911' || a === 'taycan_ev' || id === 'cayman718' || id === 'panamera19' || id === 'macans19') {
      if (h) {
        var px = h[0] + h[2] - 4.5, py = h[1] + h[3] * 0.48;
        o.push(C(px - 1.5, py - 1.2, 0.65, '#ffffff')); o.push(C(px + 1.5, py - 1.2, 0.65, '#ffffff'));
        o.push(C(px - 1.5, py + 1.2, 0.65, '#ffffff')); o.push(C(px + 1.5, py + 1.2, 0.65, '#ffffff'));
      }
      if (t) {
        o.push(P(D(['M', t[0], t[1] + 1, 'L', t[0] + t[2] + 3, t[1] + 1, 'L', t[0] + t[2] + 3, t[1] + 3.2, 'L', t[0], t[1] + 3.2, 'Z']), '#ef4444', '#7f1d1d', 0.35));
        o.push(L(t[0] + 0.5, t[1] + 2.1, t[0] + t[2] + 2.4, t[1] + 2.1, '#fee2e2', 0.7));
      }
      if (id === 'cayman718') o.push(P(D(['M', sp.wb + 20, belt + 5, 'L', sp.wb + 31, belt + 4, 'L', sp.wb + 30, belt + 12, 'L', sp.wb + 19, belt + 12, 'Z']), '#0f172a'));
      if (id === 'taycan20' || id === 'panamera19') o.push(L(sp.wf - 18, belt + 4, sp.wf - 20, belt + 13, '#0f172a', 1.6));
      return;
    }
    /* 5. ROLLS-ROYCE (Phantom / Cullinan) & RANGE ROVER: Pantheon waterfall grille + Spirit of Ecstasy + coach doors */
    if (id === 'phantom19' || id === 'cullinan19') {
      o.push(P(D(['M', x1 - 5.5, belt + 1, 'L', x1 + 0.8, belt + 1, 'L', x1 + 0.8, y1 - 5, 'L', x1 - 5.5, y1 - 5, 'Z']), lg(x1 - 5, 0, x1 + 1, 0, [[0, '#94a3b8'], [0.5, '#ffffff'], [1, '#64748b']]), '#334155', 0.45));
      for (var rg = 0; rg < 4; rg++) o.push(L(x1 - 4.5 + rg * 1.4, belt + 2, x1 - 4.5 + rg * 1.4, y1 - 6, '#475569', 0.45));
      /* Spirit of Ecstasy figurine di ujung kap */
      o.push(P(D(['M', x1 - 3.5, belt + 0.8, 'L', x1 - 2.2, belt - 3.6, 'L', x1 - 5.2, belt - 2.2, 'L', x1 - 2.6, belt + 0.8, 'Z']), '#e2e8f0', '#475569', 0.25));
      /* Garis coachline emas/perak sepanjang bodi */
      o.push(L(x0 + 10, belt + 3.2, x1 - 12, belt + 3.2, '#e2c87d', 0.65));
      return;
    }
    if (id === 'rangerover19') {
      o.push(P(D(['M', sp.wf - 20, belt + 3, 'L', sp.wf - 15, belt + 3, 'L', sp.wf - 16, belt + 15, 'L', sp.wf - 21, belt + 15, 'Z']), '#0f172a', '#cbd5e1', 0.45));
      o.push(L(x0 + 8, belt + 2.2, x1 - 8, belt + 2.2, 'rgba(255,255,255,0.45)', 0.8));
      return;
    }
    /* 6. MERCEDES-AMG G 63: sein di atas fender, engsel pintu luar, rub-strip samping, knalpot samping AMG ganda */
    if (a === 'g63' || id === 'mercg63') {
      o.push(P(D(['M', x1 - 14, belt - 1.8, 'L', x1 - 9, belt - 1.8, 'L', x1 - 9, belt + 0.5, 'L', x1 - 14, belt + 0.5, 'Z']), '#f59e0b', '#7c2d12', 0.35));
      o.push(P(D(['M', x0 + 2, belt + 4.5, 'L', x1 - 2, belt + 4.5, 'L', x1 - 2, belt + 7.2, 'L', x0 + 2, belt + 7.2, 'Z']), '#0b0d10', '#52525b', 0.3));
      [96, 56].forEach(function (hx) {
        o.push(P(D(['M', hx - 1, belt + 8, 'L', hx + 2.4, belt + 8, 'L', hx + 2.4, belt + 9.6, 'L', hx - 1, belt + 9.6, 'Z']), '#18181b'));
        o.push(P(D(['M', hx - 1, belt + 17, 'L', hx + 2.4, belt + 17, 'L', hx + 2.4, belt + 18.6, 'L', hx - 1, belt + 18.6, 'Z']), '#18181b'));
      });
      o.push(C(76, y1 + 1.2, 1.5, '#e2e8f0', '#334155', 0.4));
      o.push(C(81.5, y1 + 1.2, 1.5, '#e2e8f0', '#334155', 0.4));
      return;
    }
    /* 7. SUZUKI JIMNY 5-DOOR: 5-slot grille, sein bulat kecil di samping lampu, celah kap clamshell */
    if (a === 'jimny' || id === 'jimny') {
      o.push(P(D(['M', x1 - 6.5, belt + 3, 'L', x1 + 0.5, belt + 3, 'L', x1 + 0.5, belt + 12, 'L', x1 - 6.5, belt + 12, 'Z']), '#18181b'));
      for (var js = 0; js < 3; js++) o.push(L(x1 - 5.2 + js * 2, belt + 4.2, x1 - 5.2 + js * 2, belt + 10.8, '#52525b', 0.8));
      o.push(C(x1 - 9, belt + 6, 1.2, '#f59e0b', '#7c2d12', 0.3));
      o.push(L(x1 - 36, belt + 3, x1 - 32, belt + 3, '#18181b', 0.9));
      o.push(L(x1 - 36, belt + 5, x1 - 32, belt + 5, '#18181b', 0.9));
      return;
    }
    /* 8. BMW (330i / 530i / M4 / X1 / Z4): Hofmeister kink, kidney grille krom, side air breather, M-stripes */
    if (id.indexOf('bmw') === 0) {
      o.push(P(D(['M', gk.x0 + 1, belt - 5, 'C', gk.x0 + 5, belt - 4, gk.x0 + 6, belt - 1, gk.x0 + 2, belt, 'L', gk.x0, belt, 'Z']), '#e2e8f0'));
      o.push(P(D(['M', x1 - 4.5, belt + 5, 'L', x1 + 0.6, belt + 5.2, 'L', x1 + 0.4, belt + 12, 'L', x1 - 4.5, belt + 11.6, 'Z']), '#0b0d10', '#e2e8f0', 0.65));
      o.push(P(D(['M', sp.wf - 18, belt + 9, 'L', sp.wf - 14.5, belt + 9, 'L', sp.wf - 16, belt + 16, 'L', sp.wf - 19, belt + 16, 'Z']), '#0f172a'));
      if (id === 'bmwm4_19') {
        o.push(L(x1 - 3.2, belt + 6, x1 - 3.2, belt + 11, '#38bdf8', 0.8));
        o.push(L(x1 - 2.2, belt + 6, x1 - 2.2, belt + 11, '#1d4ed8', 0.8));
        o.push(L(x1 - 1.2, belt + 6, x1 - 1.2, belt + 11, '#ef4444', 0.8));
      }
      return;
    }
    /* 9. MERCEDES-BENZ (C300 / E300 / S450 / AMG GT R): Panamericana grille, chrome lower strip */
    if (id.indexOf('merc') === 0 || id === 'amggtr') {
      o.push(P(D(['M', x1 - 5, belt + 5, 'L', x1 + 0.6, belt + 5.5, 'L', x1 + 0.4, belt + 13, 'L', x1 - 5, belt + 12.6, 'Z']), '#0f172a', '#cbd5e1', 0.55));
      for (var ms = 0; ms < 3; ms++) o.push(L(x1 - 3.8 + ms * 1.4, belt + 6, x1 - 3.8 + ms * 1.4, belt + 12, '#e2e8f0', 0.5));
      o.push(L(sp.wb + 16, y1 - 4, sp.wf - 16, y1 - 4.2, '#e2e8f0', 0.9));
      if (id === 'amggtr') {
        o.push(L(sp.wf - 22, belt + 6, sp.wf - 14, belt + 6, '#111827', 1.4));
        o.push(L(sp.wf - 22, belt + 8.5, sp.wf - 15, belt + 8.5, '#111827', 1.4));
      }
      return;
    }
    /* 10. ALPHARD / VELLFIRE / LEXUS LM: gril krom besar berlapis + pilar B sirip hiu + list krom bawah */
    if (a === 'luxvan' || id === 'alphard' || id === 'vellfire' || id === 'lexuslm') {
      o.push(P(D(['M', x1 - 6.5, belt + 2, 'L', x1 + 0.8, belt + 2.5, 'L', x1 + 0.6, y1 - 4, 'L', x1 - 6.5, y1 - 4, 'Z']), lg(x1 - 6, 0, x1 + 1, 0, [[0, '#64748b'], [0.5, '#f8fafc'], [1, '#475569']]), '#1e293b', 0.5));
      for (var ag = 0; ag < 6; ag++) o.push(L(x1 - 6, belt + 4 + ag * 3.4, x1 + 0.5, belt + 4.2 + ag * 3.4, id === 'lexuslm' ? '#334155' : '#94a3b8', 0.65));
      if (id === 'vellfire' && h) o.push(L(h[0] + 1, h[1] + h[3] * 0.55, h[0] + h[2], h[1] + h[3] * 0.55, '#0f172a', 1.1));
      o.push(L(sp.wb + 16, y1 - 3.6, sp.wf - 16, y1 - 3.6, '#f1f5f9', 1.1));
      return;
    }
    /* 11. MITSUBISHI (Xpander / Xpander Cross / Pajero Sport / Triton): Dynamic Shield krom X besar + lampu utama di bumper bawah */
    if (a === 'xpander' || a === 'pajerosport' || a === 'triton_sc' || id === 'xpandercross' || id === 'eclipsecross') {
      o.push(P(D(['M', x1 - 8, belt + 3, 'L', x1 - 1.5, belt + 8, 'L', x1 - 1.5, belt + 15, 'L', x1 - 7.5, y1 - 3]), 'none', '#f8fafc', 2.0));
      o.push(P(D(['M', x1 - 5.5, belt + 9, 'L', x1 + 0.5, belt + 9, 'L', x1 + 0.3, belt + 16, 'L', x1 - 5.5, belt + 16, 'Z']), '#0f172a', '#94a3b8', 0.5));
      o.push(C(x1 - 2.4, belt + 12.5, 1.7, '#e0f2fe'));
      if (id === 'xpandercross' || a === 'pajerosport' || a === 'triton_sc') {
        o.push(P(D(['M', x1 - 12, y1 - 2.6, 'L', x1 - 0.5, y1 - 2.8, 'L', x1 - 1.5, y1 + 0.4, 'L', x1 - 12, y1 + 0.4, 'Z']), '#cbd5e1', '#475569', 0.4));
      }
      return;
    }
    /* 12. HYUNDAI (Stargazer / Staria / IONIQ 5 / Creta / Palisade / Kona EV): Horizon DRL / Parametric Pixel */
    if (a === 'stargazer' || a === 'staria' || id === 'konaev20') {
      o.push(P(D(['M', x1 - 18, belt + 2.5, 'L', x1 + 0.4, belt + 5.2, 'L', x1 + 0.2, belt + 7.2, 'L', x1 - 18, belt + 4.5, 'Z']), '#f0f9ff', '#38bdf8', 0.45));
      o.push(P(D(['M', x1 - 6.5, belt + 12, 'L', x1 + 0.2, belt + 12.4, 'L', x1, belt + 17.5, 'L', x1 - 6.5, belt + 17, 'Z']), '#0f172a', '#64748b', 0.4));
      o.push(C(x1 - 3.2, belt + 14.8, 1.3, '#e0f2fe'));
      return;
    }
    if (a === 'ioniq5' || id === 'ioniq5') {
      o.push(L(sp.wb + 8, y1 - 7, sp.wf - 18, belt + 1.5, 'rgba(255,255,255,0.65)', 1.2));
      o.push(L(sp.wb + 8, y1 - 5.8, sp.wf - 18, belt + 2.7, 'rgba(15,23,42,0.42)', 1.0));
      o.push(P(D(['M', sp.wb + 14, y1 - 4.5, 'L', sp.wf - 14, y1 - 4.5, 'L', sp.wf - 14, y1, 'L', sp.wb + 14, y1, 'Z']), '#cbd5e1', '#475569', 0.4));
      return;
    }
    if (id === 'creta' || id === 'palisade') {
      o.push(P(D(['M', x1 - 5.5, belt + 5, 'L', x1 + 0.6, belt + 5.5, 'L', x1 + 0.4, y1 - 7, 'L', x1 - 5.5, y1 - 7.5, 'Z']), '#18181b', '#94a3b8', 0.45));
      for (var ck = 0; ck < 3; ck++) o.push(C(x1 - 2.6, belt + 7.5 + ck * 3.2, 0.85, '#e0f2fe'));
      return;
    }
    /* 13. HONDA (Brio / Jazz / City HB / Civic RS / HR-V / CR-V / BR-V / WR-V): Solid Wing + aksen merah RS */
    if (id === 'brio' || id === 'brirs' || id === 'jazzrs' || id === 'cityhb' || id === 'civicrs' || id === 'hrv' || id === 'hrvhev26' || id === 'crv' || id === 'brv' || id === 'wrv' || id === 'mobilio19') {
      var isRs = id === 'brirs' || id === 'jazzrs' || id === 'cityhb' || id === 'civicrs' || id === 'hrvhev26';
      if (h) o.push(L(h[0] + 2, h[1] - 0.5, x1 + 0.4, h[1] + 0.4, isRs ? '#111827' : '#e2e8f0', 1.4));
      if (isRs) {
        o.push(L(x1 - 12, y1 - 1.2, x1 + 0.2, y1 - 1.2, '#ef4444', 1.2));
        o.push(L(sp.wb + 16, y1 - 1.6, sp.wf - 16, y1 - 1.6, '#dc2626', 0.9));
      }
      if (id === 'brio' || id === 'brirs') {
        o.push(P(D(['M', gk.x0 - 4, belt - 1, 'L', gk.x0 + 4, gk.x0 ? belt - 16 : 25, 'L', gk.x0 + 8, belt - 16, 'L', gk.x0 + 1, belt - 1, 'Z']), '#0f172a'));
      }
      if (id === 'hrv' || id === 'hrvhev26') o.push(P(D(['M', gk.x0 + 18, belt - 8, 'L', gk.x0 + 21, belt - 8, 'L', gk.x0 + 20, belt - 3, 'L', gk.x0 + 17, belt - 3, 'Z']), '#0f172a', '#475569', 0.35));
      return;
    }
    /* 14. TOYOTA (Fortuner / Innova / Zenix / Veloz / Land Cruiser / GR86 / HiAce): gril khas, wave chrome, vent GR86 */
    if (a === 'fortuner' || id.indexOf('fortuner') === 0) {
      o.push(P(D(['M', gk.x0 - 4, belt - 4, 'C', gk.x0 + 12, belt - 4, gk.x0 + 24, belt + 0.8, gk.x0 + 36, belt + 0.8, 'L', gk.x1 - 3, belt + 0.8]), 'none', '#f8fafc', 1.6));
      o.push(P(D(['M', x1 - 11, y1 - 2.4, 'L', x1 - 0.5, y1 - 2.6, 'L', x1 - 1.5, y1 + 0.4, 'L', x1 - 11, y1 + 0.4, 'Z']), '#cbd5e1', '#475569', 0.4));
      if (id === 'fortunergr') o.push(L(x1 - 10, y1 - 3.2, x1 - 1, y1 - 3.2, '#ef4444', 1.1));
      return;
    }
    if (a === 'innova_zenix' || id === 'zenix' || id === 'zenixq') {
      o.push(P(D(['M', x1 - 6.5, belt + 5, 'L', x1 + 0.6, belt + 5.4, 'L', x1 + 0.3, y1 - 5.5, 'L', x1 - 6.5, y1 - 5.5, 'Z']), '#18181b', '#cbd5e1', 0.55));
      o.push(P(D(['M', x1 - 10, y1 - 2.2, 'L', x1 - 0.5, y1 - 2.4, 'L', x1 - 1.5, y1 + 0.4, 'L', x1 - 10, y1 + 0.4, 'Z']), '#cbd5e1', '#475569', 0.35));
      return;
    }
    if (a === 'gr86' || id === 'gr86') {
      o.push(P(D(['M', sp.wf - 19, belt + 6, 'L', sp.wf - 14.5, belt + 5.5, 'L', sp.wf - 16.5, belt + 14, 'L', sp.wf - 20.5, belt + 14, 'Z']), '#0f172a', '#334155', 0.4));
      return;
    }
    if (id === 'landcruiser') {
      o.push(P(D(['M', x1 - 6, belt + 4, 'L', x1 + 0.6, belt + 4.4, 'L', x1 + 0.4, y1 - 7, 'L', x1 - 6, y1 - 7, 'Z']), '#18181b', '#cbd5e1', 0.5));
      for (var lc = 0; lc < 4; lc++) o.push(L(x1 - 5.5, belt + 6 + lc * 3.8, x1 + 0.3, belt + 6.2 + lc * 3.8, '#e2e8f0', 0.9));
      return;
    }
    if (id === 'veloz') {
      if (t) o.push(L(t[0] - 0.5, t[1] + 2.5, t[0] + t[2] + 4, t[1] + 2.5, '#ef4444', 1.6));
      return;
    }
    /* 15. SUZUKI (Ignis C-pillar gills / XL7 skid plate) & WULING (Air EV / BinguoEV) & BYD (Atto 3 ripple / Seal) */
    if (id === 'ignis') {
      for (var ig = 0; ig < 3; ig++) o.push(L(gk.x0 - 4 + ig * 3.2, belt - 9, gk.x0 - 7 + ig * 3.2, belt - 2, '#1e293b', 1.3));
      return;
    }
    if (id === 'xl7') {
      o.push(P(D(['M', x1 - 11, y1 - 2.4, 'L', x1 - 1, y1 - 2.6, 'L', x1 - 2, y1 + 0.4, 'L', x1 - 11, y1 + 0.4, 'Z']), '#cbd5e1', '#475569', 0.35));
      return;
    }
    if (a === 'airev' || id === 'airev' || id === 'airevlr') {
      o.push(L(136, 42.4, 157, 42.4, '#f0f9ff', 2.0));
      o.push(P(D(['M', 150, 50, 'L', 157, 50, 'L', 156.5, 56, 'L', 150, 56, 'Z']), '#0f172a', '#64748b', 0.45));
      o.push(C(153.5, 53, 1.5, '#e0f2fe'));
      return;
    }
    if (id === 'atto3') {
      for (var at = 0; at < 4; at++) o.push(L(gk.x0 - 1, belt - 11 + at * 2.5, gk.x0 + 5, belt - 11.8 + at * 2.5, '#f8fafc', 0.8));
      return;
    }
    /* 16. BUS SHD (DAMRI / BORNEO / PARIWISATA): AC atap, kaca depan double-deck + LED rute, 3 pintu bagasi bawah, livery */
    if (a === 'bus_coach') {
      /* Unit AC atap */
      o.push(P(D(['M', 54, 1.5, 'L', 132, 1.5, 'C', 136, 1.5, 138, 3, 139, 5, 'L', 49, 5, 'C', 50, 3, 52, 1.5, 54, 1.5, 'Z']), '#e2e8f0', '#475569', 0.5));
      /* Sekat kaca depan double-glass SHD + papan LED rute */
      o.push(L(172, 22, 194, 22, '#0f172a', 2.2));
      o.push(P(D(['M', 175, 14, 'L', 190, 14, 'L', 190, 18.5, 'L', 175, 18.5, 'Z']), '#18181b'));
      o.push(L(177, 16.2, 188, 16.2, '#f59e0b', 1.2));
      /* 3 pintu bagasi bawah + handel krom */
      [60, 88, 116].forEach(function (bx) {
        o.push(P(D(['M', bx, 49, 'L', bx + 25, 49, 'L', bx + 25, 65, 'L', bx, 65, 'Z']), 'rgba(15,23,42,0.12)', 'rgba(15,23,42,0.45)', 0.5));
        o.push(L(bx + 10, 52, bx + 15, 52, '#e2e8f0', 0.9));
      });
      /* Livery striping bus */
      o.push(P(D(['M', 8, 44, 'L', 162, 41, 'L', 164, 45, 'L', 8, 48, 'Z']), '#f8fafc', 'none', 0, 0.85));
      o.push(P(D(['M', 8, 48, 'L', 156, 45.5, 'L', 157, 47.5, 'L', 8, 50, 'Z']), sp.caliper || '#facc15', 'none', 0, 0.9));
      return;
    }
    /* 17. TRUK HINO BOX: wind deflector atap, spion tangkai ganda, batang kunci pintu boks, strip reflektor safety */
    if (sp.boxTruk) {
      o.push(P(D(['M', 150, 10, 'L', 150, 3, 'C', 162, 3.5, 174, 5.5, 180, 10, 'Z']), geserHex(w, 18), '#334155', 0.5));
      o.push(L(188, 15, 195, 14, '#111827', 1.1));
      o.push(L(189, 28, 195, 27, '#111827', 1.0));
      o.push(P(D(['M', 193.5, 13, 'L', 197, 13, 'L', 197, 28.5, 'L', 193.5, 28.5, 'Z']), '#0f172a', '#64748b', 0.45));
      /* Strip reflektor kuning-merah tepi boks + underrun bar */
      for (var sr = 0; sr < 12; sr++) o.push(L(6 + sr * 11.5, 58.2, 13 + sr * 11.5, 58.2, sr % 2 ? '#facc15' : '#ef4444', 1.3));
      o.push(P(D(['M', 64, 65, 'L', 140, 65, 'L', 140, 67.5, 'L', 64, 67.5, 'Z']), '#cbd5e1', '#334155', 0.4));
      return;
    }
    /* 18. PIKAP NIAGA (Gran Max / Carry / L300 / Traga / Hilux Rangga): engsel pintu bak, kait tali terpal, kepet lumpur */
    if (sp.bedLine) {
      var bx0 = sp.bedLine[0], bx1 = sp.bedLine[2], by = sp.bedLine[1];
      [bx0 + 8, (bx0 + bx1) * 0.5, bx1 - 8].forEach(function (hx) {
        o.push(P(D(['M', hx - 1.5, by + 2, 'L', hx + 1.5, by + 2, 'L', hx + 1.5, by + 6, 'L', hx - 1.5, by + 6, 'Z']), '#334155'));
        o.push(C(hx, by - 2.2, 0.9, '#64748b'));
      });
      o.push(P(D(['M', sp.wb - sp.wr - 4, sp.wy + 3, 'L', sp.wb - sp.wr - 1.5, sp.wy + 3, 'L', sp.wb - sp.wr - 2, sp.wy + 12, 'L', sp.wb - sp.wr - 4.5, sp.wy + 12, 'Z']), '#18181b'));
      if (a === 'l300') {
        o.push(L(112, 12, 112, 44, '#e2e8f0', 1.8));
        o.push(L(110, 16, 117, 16, '#e2e8f0', 1.2));
        o.push(L(110, 24, 117, 24, '#e2e8f0', 1.2));
      }
    }
  }
  function detailBan(sp) {
    var OP = g.KK_MOTOR_DESAIN && g.KK_MOTOR_DESAIN._ops; if (!OP || !POLES) return null;
    var o = [];
    [sp.wb, sp.wf].forEach(function (wx) {
      var r = sp.wr, y = sp.wy;
      o.push(OP.C(wx, y, r * 0.9, 'none', 'rgba(255,255,255,0.08)', r * 0.12));
      o.push(OP.P(OP.D(['M', wx - r * 0.86, y - r * 0.3, 'C', wx - r * 0.7, y - r * 0.82, wx - r * 0.1, y - r * 0.98, wx + r * 0.35, y - r * 0.9]), 'none', 'rgba(255,255,255,0.22)', 0.7));
      o.push(OP.C(wx, y, r * 0.71, 'none', 'rgba(255,255,255,0.45)', 0.4));
      for (var lu = 0; lu < 5; lu++) { var al = lu * Math.PI * 0.4 - Math.PI / 2; o.push(OP.C(wx + Math.cos(al) * r * 0.13, y + Math.sin(al) * r * 0.13, Math.max(0.35, r * 0.03), '#d4d4d8', '#3f3f46', 0.2)); }
      [0.2, 1.3, 2.4, 3.6, 4.8].forEach(function (aa) { o.push(OP.P(OP.D(['M', wx + Math.cos(aa) * r * 0.86, y + Math.sin(aa) * r * 0.86, 'C', wx + Math.cos(aa + 0.15) * r * 0.86, y + Math.sin(aa + 0.15) * r * 0.86, wx + Math.cos(aa + 0.3) * r * 0.86, y + Math.sin(aa + 0.3) * r * 0.86, wx + Math.cos(aa + 0.45) * r * 0.86, y + Math.sin(aa + 0.45) * r * 0.86]), 'none', 'rgba(255,255,255,0.18)', 0.5)); });
    });
    return o;
  }
  /* lapisan di belakang bodi: rongga spakbor gelap */
  function detailBawahMobil(sp) {
    var OP = g.KK_MOTOR_DESAIN && g.KK_MOTOR_DESAIN._ops; if (!OP || !sp.premium) return null;
    var q = sp.premium, o = [];
    [sp.wb, sp.wf].forEach(function (wx) {
      o.push({ k: 'g', clip: OP.D(['M', wx - q.ra - 1, 0, 'L', wx + q.ra + 1, 0, 'L', wx + q.ra + 1, q.yB + 0.5, 'L', wx - q.ra - 1, q.yB + 0.5, 'Z']), ops: [OP.C(wx, sp.wy, q.ra - 0.2, OP.rg(wx, sp.wy - 4, q.ra, [[0, '#2a2f37'], [1, '#07080a']]))] });
    });
    return o;
  }
  /* detail premium (dipakai kartu dealer SVG & kanvas jalan, bentuk sama persis) */
  function detailMobil(sp, w) {
    var OP = g.KK_MOTOR_DESAIN && g.KK_MOTOR_DESAIN._ops; if (!OP || !sp.premium) return null;
    var P = OP.P, C = OP.C, L = OP.L, D = OP.D, lg = OP.lg, rg = OP.rg, q = sp.premium, o = [];
    var wb = sp.wb, wf = sp.wf, wy = sp.wy, r = sp.wr, yb = q.yB, x0 = q.x0, x1 = q.x1, bY = q.bY, rY = q.rY, cX = q.cX, hY = q.hY, ra = q.ra, tp = q.tipe;
    var krom = q.mewah || sp.chromeWin;
    /* pantulan cakrawala & bayangan bahu */
    o.push({ k: 'g', clip: sp.body, ops: [
      P(D(['M', 0, yb - 17, 'L', 200, yb - 19, 'L', 200, yb - 14, 'L', 0, yb - 12, 'Z']), 'rgba(255,255,255,0.14)'),
      P(D(['M', 0, bY + 8, 'L', 200, bY + 6.5, 'L', 200, bY + 10, 'L', 0, bY + 11.5, 'Z']), 'rgba(0,0,0,0.12)'),
      P(D(['M', 0, rY - 4, 'L', 200, rY - 4, 'L', 200, rY + 2.2, 'L', 0, rY + 2.2, 'Z']), 'rgba(255,255,255,0.22)')
    ].concat(q.atapKontras ? [P(D(['M', 0, rY - 4, 'L', 200, rY - 4, 'L', 200, rY + 3, 'L', 0, rY + 3, 'Z']), '#f8fafc')] : []) });
    /* garis pintu bawah (lekuk kedua) */
    if (tp === 'truk') return detailTruk(sp, w, o, OP);
    o.push(P(D(['M', wb + ra + 2, yb - 9.5, 'C', wb + 40, yb - 10.5, wf - 40, yb - 11.5, wf - ra - 2, yb - 12]), 'none', 'rgba(255,255,255,0.38)', 0.8));
    o.push(P(D(['M', wb + ra + 2, yb - 8.6, 'C', wb + 40, yb - 9.6, wf - 40, yb - 10.6, wf - ra - 2, yb - 11.1]), 'none', 'rgba(15,23,42,0.3)', 0.8));
    /* side skirt / cladding */
    o.push(P(D(['M', wb + ra - 0.5, yb - 4.5, 'L', wf - ra + 0.5, yb - 4.8, 'L', wf - ra + 0.5, yb + 0.2, 'L', wb + ra - 0.5, yb + 0.2, 'Z']), lg(0, yb - 5, 0, yb, [[0, '#2b2f36'], [1, '#0b0d10']]), '#0b0d10', 0.3));
    o.push(L(wb + ra, yb - 4.2, wf - ra, yb - 4.5, krom ? '#e5e7eb' : 'rgba(255,255,255,0.28)', krom ? 0.9 : 0.5));
    if (q.clad || q.flare) {
      [wb, wf].forEach(function (wx) {
        var t = q.flare ? 3.4 : 2.4, R2 = ra + t * 0.5;
        o.push(P(D(['M', wx + R2, yb + 0.2, 'C', wx + R2, wy - R2 * 0.55, wx + R2 * 0.55, wy - R2, wx, wy - R2, 'C', wx - R2 * 0.55, wy - R2, wx - R2, wy - R2 * 0.55, wx - R2, yb + 0.2]), 'none', '#1a1d22', t));
      });
      o.push(P(D(['M', x0 + 1, yb - 4, 'L', wb - ra, yb - 4, 'L', wb - ra, yb, 'L', x0 + 3, yb, 'Z']), '#1a1d22'));
      o.push(P(D(['M', wf + ra, yb - 4, 'L', x1, yb - 4, 'L', x1 - 2, yb, 'L', wf + ra, yb, 'Z']), '#1a1d22'));
    }
    /* list jendela krom/hitam */
    o.push(L(q.gRb[0] + 1, (q.gRb[1] + bY) / 2 + 0.7, cX - 6, bY + 0.7, krom ? '#e5e7eb' : '#111827', 1.1));
    /* atap: antena sirip hiu + rel atap */
    if (tp !== 'pikap' && !q.mid) {
      var fx = (tp === 'sedan' || tp === 'fast') ? sp.premium.gRb[0] + 30 : x0 + 22;
      o.push(P(D(['M', fx, rY - 0.4, 'C', fx + 1, rY - 4.2, fx + 4, rY - 4.6, fx + 7, rY - 0.6, 'Z']), '#111827', '#0b0d10', 0.3));
    }
    if (q.rail) o.push(P(D(['M', x0 + 14, rY - 1.4, 'L', q.aT - 14, rY - 1.4, 'L', q.aT - 16, rY - 3.6, 'L', x0 + 16, rY - 3.6, 'Z']), lg(0, rY - 3.6, 0, rY - 1.4, [[0, '#d1d5db'], [1, '#4b5563']]), '#1f2937', 0.3));
    /* gagang pintu rata bodi */
    (sp.handles || []).forEach(function (hd) {
      o.push(P(D(['M', hd[0], hd[1] + 1, 'C', hd[0], hd[1] - 0.2, hd[0] + 7, hd[1] - 0.4, hd[0] + 7, hd[1] + 0.8, 'C', hd[0] + 7, hd[1] + 2, hd[0], hd[1] + 2.2, hd[0], hd[1] + 1, 'Z']), krom ? lg(0, hd[1], 0, hd[1] + 2, [[0, '#f8fafc'], [1, '#94a3b8']]) : geserHex(w, -40), 'rgba(15,23,42,0.6)', 0.3));
    });
    /* spion bodi warna + sein LED */
    var mx = sp.mirror[0], my = sp.mirror[1];
    o.push(P(D(['M', mx - 2, my + 3.5, 'L', mx + 1, my + 1, 'L', mx + 3, my + 3.8, 'Z']), '#111827'));
    o.push(P(D(['M', mx - 4.5, my - 1, 'C', mx - 4, my - 4, mx + 5, my - 4.2, mx + 6, my - 1.2, 'C', mx + 6, my + 1.6, mx - 3, my + 2, mx - 4.5, my - 1, 'Z']), lg(0, my - 4, 0, my + 2, [[0, geserHex(w, 40)], [1, geserHex(w, -40)]]), '#1f2937', 0.5));
    o.push(L(mx - 3, my + 0.8, mx + 4.5, my + 0.4, '#f59e0b', 0.8));
    /* pikap: bak & dinding kabin */
    if (tp === 'pikap') {
      var xc = q.xc, bdY = q.bedY;
      o.push(P(D(['M', x0 + 1.5, bdY - 0.3, 'L', xc - 1.5, bdY - 0.3, 'L', xc - 1.5, bdY + 2.6, 'L', x0 + 1.5, bdY + 2.6, 'Z']), lg(0, bdY, 0, bdY + 3, [[0, geserHex(w, 30)], [1, geserHex(w, -40)]]), 'rgba(15,23,42,0.5)', 0.4));
      o.push(L(x0 + 3, bdY + 4, x0 + 3, yb - 3, 'rgba(15,23,42,0.35)', 0.7));
      o.push(P(D(['M', x0 + 5, bdY + 9, 'L', x0 + 11, bdY + 9, 'L', x0 + 11, bdY + 11, 'L', x0 + 5, bdY + 11, 'Z']), '#1f2937'));
      o.push(L(xc + 0.5, rY + 5, xc + 0.5, bY + 8, 'rgba(15,23,42,0.35)', 0.8));
      if (q.semi) o.push(L(xc + 4, bY + 2, xc + 4, yb - 6, 'rgba(15,23,42,0.3)', 0.7));
    }
    /* lampu depan */
    var hx = x1 - 17, hy = hY + 1.6;
    if (q.bulat) {
      o.push(C(x1 - 5, hy + 2.2, 3.6, '#0f172a', '#334155', 0.5));
      o.push(C(x1 - 5, hy + 2.2, 2.6, rg(x1 - 5.6, hy + 1.6, 3, [[0, '#ffffff'], [0.6, '#e0f2fe'], [1, '#7dd3fc']])));
      o.push(P(D(['M', x1 - 9.6, hy + 2.2, 'C', x1 - 9.6, hy - 2.4, x1 - 0.4, hy - 2.4, x1 - 0.4, hy + 2.2]), 'none', '#f0f9ff', 0.7));
    } else if (q.kotak) {
      o.push(P(D(['M', x1 - 7, hy - 1.5, 'L', x1 + 0.8, hy - 1.5, 'L', x1 + 0.8, hy + 5.5, 'L', x1 - 7, hy + 5.5, 'Z']), '#0f172a', '#475569', 0.5));
      o.push(C(x1 - 3, hy + 2, 2.4, rg(x1 - 3.4, hy + 1.6, 2.4, [[0, '#ffffff'], [1, '#93c5fd']])));
    } else {
      var th = q.tajam || q.sport ? 3.6 : 5;
      o.push(P(D(['M', hx, hy + 1.5, 'C', hx + 5, hy - 0.6, x1 - 4, hy - 0.4, x1 + 0.6, hy + 1.2, 'L', x1 + 0.6, hy + th - 0.6, 'C', x1 - 6, hy + th + 0.4, hx + 4, hy + th + 0.6, hx, hy + 1.5, 'Z']), lg(0, hy, 0, hy + th, [[0, '#1e293b'], [1, '#020617']]), '#0b0d10', 0.5));
      o.push(L(hx + 1.5, hy + 1.6, x1, hy + 0.9, '#e0f2fe', 1));
      o.push(C(x1 - 5, hy + th * 0.62, 1.3, rg(x1 - 5.3, hy + th * 0.55, 1.3, [[0, '#ffffff'], [1, '#93c5fd']])));
      if (!q.tajam) o.push(C(x1 - 9, hy + th * 0.66, 1.1, rg(x1 - 9.3, hy + th * 0.6, 1.1, [[0, '#ffffff'], [1, '#93c5fd']])));
    }
    if (q.drl) o.push(P(D(['M', x1 - 12, hY + 0.4, 'L', x1, hY + 0.8, 'L', x1 + 0.4, hY + 2, 'L', x1 - 12, hY + 1.6, 'Z']), '#e0f2fe'));
    /* gril: muka depan (bila besar) + intake bawah berjaring + lampu kabut */
    if (q.grille) {
      o.push(P(D(['M', x1 - 2, hY + 7, 'L', x1 + 1.1, hY + 7.4, 'L', x1 + 1.2, yb - 11, 'L', x1 - 2, yb - 11.5, 'Z']), lg(x1 - 2, 0, x1 + 1, 0, [[0, '#94a3b8'], [0.5, '#f8fafc'], [1, '#64748b']]), '#334155', 0.4));
      for (var gk = 0; gk < 4; gk++) o.push(L(x1 - 2, hY + 9 + gk * ((yb - 21 - hY) / 4), x1 + 1, hY + 9.2 + gk * ((yb - 21 - hY) / 4), '#475569', 0.5));
    }
    var gy = yb - 11;
    if (!q.ev) {
      o.push(P(D(['M', x1 - 14, gy, 'L', x1 + 0.6, gy - 0.6, 'L', x1 + 0.2, gy + 6, 'L', x1 - 12, gy + 6.4, 'Z']), '#0b0d10', '#3f444c', 0.4));
      for (var m = 0; m < 4; m++) o.push(L(x1 - 12 + m * 3.2, gy + 0.6, x1 - 10.5 + m * 3.2, gy + 5.6, '#2f343b', 0.5));
    } else {
      o.push(L(x1 - 13, gy + 3, x1, gy + 2.6, '#38bdf8', 0.9));
    }
    if (!q.sport) o.push(C(x1 - 15.5, gy + 3, 1.3, '#f8fafc', '#334155', 0.4));
    if (q.suv || q.flare) o.push(P(D(['M', x1 - 10, yb - 1.5, 'L', x1 - 1, yb - 2, 'L', x1 - 2, yb + 0.6, 'L', x1 - 10, yb + 0.6, 'Z']), '#cbd5e1', '#475569', 0.3));
    /* mobil sport: kisi samping, spoiler, knalpot ganda */
    if (q.sport) {
      var vx = q.mid ? wb + ra + 8 : wf - ra - 14;
      o.push(P(D(['M', vx, bY + 7, 'L', vx + 12, bY + 5, 'L', vx + 11, bY + 11, 'L', vx + 1, bY + 12, 'Z']), '#0b0d10', 'rgba(255,255,255,0.25)', 0.4));
      var dk = q.deckY || q.bYr; o.push(P(D(['M', x0 + 3, dk - 1.6, 'L', x0 + 17, dk - 3, 'L', x0 + 18, dk - 1.2, 'L', x0 + 4, dk + 0.2, 'Z']), '#0b0d10'));
      o.push(C(x0 + 5, yb - 3, 1.6, '#d4d4d8', '#27272a', 0.6)); o.push(C(x0 + 10, yb - 3, 1.6, '#d4d4d8', '#27272a', 0.6));
    } else if (!q.ev && tp !== 'pikap') o.push(P(D(['M', x0 + 3, yb - 2.6, 'L', x0 + 9, yb - 2.8, 'L', x0 + 9, yb - 0.8, 'L', x0 + 3, yb - 0.6, 'Z']), '#d4d4d8', '#27272a', 0.4));
    /* lampu belakang LED bersayap */
    var tx = x0 + 1.4, ty = sp.tail[1] + 1;
    o.push(P(D(['M', tx, ty - 1, 'L', tx + 7.5, ty + 0.9, 'L', tx + 6.5, ty + 4, 'L', tx + 2, ty + 9, 'L', tx - 0.4, ty + 8.5, 'Z']), lg(tx, 0, tx + 7, 0, [[0, '#7f1d1d'], [0.5, '#ef4444'], [1, '#fca5a5']]), '#450a0a', 0.5));
    o.push(L(tx + 1, ty + 1.6, tx + 6.2, ty + 2.5, '#fee2e2', 0.6));
    o.push(L(x0 + 1, yb - 7.5, x0 + 6, yb - 7.8, '#dc2626', 1.1));
    return o;
  }
  var SPEK = {
    granmax:    { a: 'granmax',      w: '#f1f5f9' },
    carry:      { a: 'carry',        w: '#f8fafc' },
    l300:       { a: 'l300',         w: '#18181b' },
    traga:      { a: 'traga',        w: '#f8fafc' },
    hilux:      { a: 'hilux_rangga', w: '#e2e8f0' },
    triton:     { a: 'triton_sc',    w: '#f1f5f9' },
    calya:      { a: 'calya_sigra',  w: '#a89f91' },
    sigra:      { a: 'calya_sigra',  w: '#4b5563', chromeWin: true },
    ayla:       { a: 'agya_ayla',    w: '#cbd5e1', rim: 'alloy5' },
    agya:       { a: 'agya_ayla',    w: '#eab308', roof: '#111827', caliper: '#ef4444' },
    brio:       { a: 'brio',         w: '#dc2626' },
    airev:      { a: 'airev',        w: '#f8fafc', roof: '#1e293b' },
    xenia:      { a: 'avanza_mpv',   w: '#64748b', rim: 'alloy5' },
    avanza:     { a: 'avanza_mpv',   w: '#cbd5e1' },
    avanzahev27:{ a: 'avanza_mpv',   w: '#e2e8f0', chromeWin: true },
    ertiga:     { a: 'ertiga',       w: '#991b1b' },
    terios:     { a: 'lsuv',         w: '#57534e' },
    rush:       { a: 'lsuv',         w: '#f1f5f9', caliper: '#ef4444', sideMolding: true },
    xl7:        { a: 'lsuv',         w: '#d6cbb8', roof: '#18181b' },
    veloz:      { a: 'avanza_mpv',   w: '#f1f5f9', chromeWin: true, roofRail: [34, 14, 86] },
    xpander:    { a: 'xpander',      w: '#f1f5f9' },
    stargazer:  { a: 'stargazer',    w: '#94a3b8' },
    binguoev:   { a: 'binguoev',     w: '#d6c7b2', roof: '#f8fafc' },
    bydm6:      { a: 'avanza_mpv',   w: '#e2e8f0', rim: 'aero', chromeWin: true, ev: true },
    creta:      { a: 'compact_suv',  w: '#f1f5f9', roof: '#111827', cPillarAccent: '#cbd5e1' },
    hrv:        { a: 'coupe_suv',    w: '#94a3b8' },
    hrvhev26:   { a: 'coupe_suv',    w: '#cbd5e1', caliper: '#ef4444' },
    innova:     { a: 'innova_reborn',w: '#cbd5e1' },
    zenix:      { a: 'innova_zenix', w: '#e5e7eb' },
    zenix27:    { a: 'innova_zenix', w: '#cbd5e1' },
    raize:      { a: 'compact_suv',  w: '#0ea5e9', roof: '#0f172a', caliper: '#ef4444' },
    brv:        { a: 'lsuv',         w: '#b5a692', chromeWin: true },
    cloudev:    { a: 'cloudev',      w: '#d1d5db' },
    yariscross: { a: 'compact_suv',  w: '#dc2626', roof: '#111827', rim: 'alloy10' },
    atto3:      { a: 'compact_suv',  w: '#3b82f6', rim: 'aero', cPillarAccent: '#cbd5e1', ev: true },
    hiace:      { a: 'hiace',        w: '#cbd5e1' },
    jimny:      { a: 'jimny',        w: '#84a94c', roof: '#18181b' },
    hiluxdc:    { a: 'hilux_dc',     w: '#27272a' },
    fortuner:   { a: 'fortuner',     w: '#1e293b', caliper: '#ef4444' },
    fortuner28: { a: 'fortuner',     w: '#111827', caliper: '#ef4444' },
    pajerosport:{ a: 'pajerosport',  w: '#1f2937', caliper: '#ef4444' },
    civicrs:    { a: 'sedan_sport',  w: '#dc2626', caliper: '#ef4444' },
    bydseal:    { a: 'sedan_sport',  w: '#3b82f6', rim: 'aero', caliper: '#ef4444', ev: true },
    crv:        { a: 'flagship_suv', w: '#1e3a5f', rim: 'sport', step: null },
    ioniq5:     { a: 'ioniq5',       w: '#c5bda8' },
    sealion7:   { a: 'coupe_suv',    w: '#1d4ed8', rim: 'sport', caliper: '#ef4444', ev: true },
    camry:      { a: 'sedan_exec',   w: '#374151', rim: 'alloy10' },
    gr86:       { a: 'gr86',         w: '#dc2626' },
    staria:     { a: 'staria',       w: '#1f2937' },
    palisade:   { a: 'flagship_suv', w: '#1e293b', rim: 'alloy10', cPillarAccent: '#cbd5e1' },
    model3:     { a: 'sedan_sport',  w: '#dc2626', rim: 'aero', caliper: '#ef4444', ev: true },
    bmw330i:    { a: 'sedan_exec',   w: '#1d4ed8', rim: 'sport', caliper: '#ef4444' },
    alphard:    { a: 'luxvan',       w: '#f5f5f4' },
    vellfire:   { a: 'luxvan',       w: '#18181b' },
    lexuslm:    { a: 'luxvan',       w: '#64748b' },
    landcruiser:{ a: 'flagship_suv', w: '#334155', rim: 'alloy10' },
    porsche911: { a: 'porsche911',   w: '#dc2626' },
    mercg63:    { a: 'g63',          w: '#18181b' },
    /* P85 (Fase D): Tambahan Mobil Populer & EV (2020+) */
    rocky:      { a: 'compact_suv',  w: '#dc2626', roof: '#18181b' },
    cityhb:     { a: 'brio',         w: '#f97316', rim: 'sport', caliper: '#ef4444' },
    wrv:        { a: 'compact_suv',  w: '#b91c1c', roof: '#111827', caliper: '#ef4444' },
    omoda5:     { a: 'coupe_suv',    w: '#cbd5e1', roof: '#18181b', caliper: '#ef4444' },
    omoda_e5:   { a: 'coupe_suv',    w: '#10b981', roof: '#0f172a', rim: 'aero', ev: true },
    mazda3:     { a: 'brio',         w: '#991b1b', rim: 'alloy10' },
    konaev20:   { a: 'compact_suv',  w: '#f8fafc', roof: '#1e293b', rim: 'aero', ev: true },
    /* P257 (Poin 9): 3 Armada Bus Resmi PO Kalimantan */
    bus_damri:      { a: 'bus_coach', w: '#1d4ed8', roof: '#f8fafc', caliper: '#facc15' },
    bus_borneo:     { a: 'bus_coach', w: '#b91c1c', roof: '#111827', caliper: '#f59e0b' },
    bus_pariwisata: { a: 'bus_coach', w: '#0f766e', roof: '#fef3c7', caliper: '#38bdf8' }
  };

  /* P137: ciri khas tiap model populer (lampu depan/belakang, cladding, fender flare) */
  var CIRI_MOBIL = {
    brio: { headStyle: 'sipit', tailStyle: 'strip' }, cityhb: { headStyle: 'sipit', tailStyle: 'strip' }, mazda3: { headStyle: 'sipit', tailStyle: 'strip' },
    ayla: { headStyle: 'sipit', tailStyle: 'vert' }, agya: { headStyle: 'sipit', tailStyle: 'vert' },
    calya: { headStyle: 'tegak', tailStyle: 'vert' }, sigra: { headStyle: 'tegak', tailStyle: 'vert' },
    xenia: { headStyle: 'sipit', tailStyle: 'vert' }, avanza: { headStyle: 'sipit', tailStyle: 'vert' }, avanzahev27: { headStyle: 'sipit', tailStyle: 'vert' },
    veloz: { headStyle: 'sipit', tailStyle: 'strip', cladding: true },
    xpander: { headStyle: 'sipit', tailStyle: 'boomerang', cladding: true },
    stargazer: { headStyle: 'sipit', tailStyle: 'strip', cladding: true },
    ertiga: { headStyle: 'sipit', tailStyle: 'vert' },
    terios: { headStyle: 'tegak', tailStyle: 'vert', cladding: true, flare: true }, rush: { headStyle: 'sipit', tailStyle: 'vert', cladding: true, flare: true },
    xl7: { headStyle: 'sipit', tailStyle: 'vert', cladding: true }, brv: { headStyle: 'sipit', tailStyle: 'strip', cladding: true },
    raize: { headStyle: 'sipit', tailStyle: 'vert', cladding: true }, rocky: { headStyle: 'sipit', tailStyle: 'vert', cladding: true },
    wrv: { headStyle: 'sipit', tailStyle: 'strip', cladding: true }, yariscross: { headStyle: 'sipit', tailStyle: 'strip', cladding: true },
    creta: { headStyle: 'sipit', tailStyle: 'strip', cladding: true }, hrv: { headStyle: 'sipit', tailStyle: 'strip' }, hrvhev26: { headStyle: 'sipit', tailStyle: 'strip' },
    innova: { headStyle: 'tegak', tailStyle: 'vert' }, zenix: { headStyle: 'sipit', tailStyle: 'strip' }, zenix27: { headStyle: 'sipit', tailStyle: 'strip' },
    fortuner: { headStyle: 'sipit', tailStyle: 'strip', cladding: true, flare: true }, fortuner28: { headStyle: 'sipit', tailStyle: 'strip', cladding: true, flare: true },
    pajerosport: { headStyle: 'sipit', tailStyle: 'vert', cladding: true, flare: true },
    hilux: { headStyle: 'tegak', tailStyle: 'vert', flare: true }, hiluxdc: { headStyle: 'sipit', tailStyle: 'vert', cladding: true, flare: true }, triton: { headStyle: 'sipit', tailStyle: 'vert', flare: true },
    jimny: { headStyle: 'bulat', tailStyle: 'vert', cladding: true, flare: true }, mercg63: { headStyle: 'bulat', tailStyle: 'vert', cladding: true, flare: true },
    civicrs: { headStyle: 'sipit', tailStyle: 'strip' }, camry: { headStyle: 'sipit', tailStyle: 'strip' }, bmw330i: { headStyle: 'sipit', tailStyle: 'strip' }, gr86: { headStyle: 'sipit', tailStyle: 'strip' },
    porsche911: { headStyle: 'bulat', tailStyle: 'strip' }, model3: { headStyle: 'sipit', tailStyle: 'strip' }, bydseal: { headStyle: 'sipit', tailStyle: 'strip' },
    ioniq5: { headStyle: 'piksel', tailStyle: 'strip' }, atto3: { headStyle: 'sipit', tailStyle: 'strip', cladding: true }, sealion7: { headStyle: 'sipit', tailStyle: 'strip' },
    crv: { headStyle: 'sipit', tailStyle: 'vert' }, palisade: { headStyle: 'sipit', tailStyle: 'vert', cladding: true }, landcruiser: { headStyle: 'tegak', tailStyle: 'vert', cladding: true, flare: true },
    alphard: { headStyle: 'sipit', tailStyle: 'strip' }, vellfire: { headStyle: 'sipit', tailStyle: 'strip' }, lexuslm: { headStyle: 'sipit', tailStyle: 'strip' }, staria: { headStyle: 'sipit', tailStyle: 'strip' },
    hiace: { headStyle: 'sipit', tailStyle: 'vert' }, omoda5: { headStyle: 'sipit', tailStyle: 'strip' }, omoda_e5: { headStyle: 'sipit', tailStyle: 'strip' }, konaev20: { headStyle: 'piksel', tailStyle: 'strip' }
  };
  Object.keys(CIRI_MOBIL).forEach(function (k) { if (SPEK[k]) Object.keys(CIRI_MOBIL[k]).forEach(function (p) { SPEK[k][p] = CIRI_MOBIL[k][p]; }); });

  /* P138: tahap 3 — sisa model & detail premium */
  var CIRI_MOBIL3 = {
    granmax: { headStyle: 'tegak', tailStyle: 'vert' }, carry: { headStyle: 'tegak', tailStyle: 'vert' }, l300: { headStyle: 'bulat', tailStyle: 'vert' }, traga: { headStyle: 'tegak', tailStyle: 'vert' },
    airev: { headStyle: 'bulat', tailStyle: 'vert' }, binguoev: { headStyle: 'bulat', tailStyle: 'vert' }, bydm6: { headStyle: 'sipit', tailStyle: 'strip' }, cloudev: { headStyle: 'sipit', tailStyle: 'strip' },
    alphard: { chromeWin: true }, vellfire: { chromeWin: true }, lexuslm: { chromeWin: true }, camry: { chromeWin: true }, bmw330i: { chromeWin: true }, landcruiser: { chromeWin: true }, crv: { chromeWin: true }, hiace: { roofRail: [30, 6, 130] }
  };
  Object.keys(CIRI_MOBIL3).forEach(function (k) { if (SPEK[k]) Object.keys(CIRI_MOBIL3[k]).forEach(function (p) { SPEK[k][p] = CIRI_MOBIL3[k][p]; }); });
  /* P221: tambahan 22 mobil (Jazz RS, Rocky/Raize, Fortuner, Pajero Sport, EV, dll.), memakai bentuk vektor yang sama dengan mobil lain */
  var MOBIL_P221 = {
    jazzrs:       { a: 'brio',         w: '#e2e8f0', rim: 'sport', caliper: '#ef4444', headStyle: 'sipit', tailStyle: 'strip' },
    brirs:        { a: 'brio',         w: '#f97316', rim: 'sport', caliper: '#ef4444', headStyle: 'sipit', tailStyle: 'strip' },
    ignis:        { a: 'agya_ayla',    w: '#84cc16', roof: '#18181b', headStyle: 'sipit', tailStyle: 'vert', cladding: true },
    yaris:        { a: 'brio',         w: '#dc2626', roof: '#18181b', rim: 'alloy10', caliper: '#ef4444', headStyle: 'sipit', tailStyle: 'strip' },
    vios:         { a: 'sedan_sport',  w: '#cbd5e1', rim: 'alloy10', headStyle: 'sipit', tailStyle: 'strip' },
    rockyturbo:   { a: 'compact_suv',  w: '#f8fafc', roof: '#dc2626', caliper: '#ef4444', headStyle: 'sipit', tailStyle: 'vert', cladding: true },
    rockyhev:     { a: 'compact_suv',  w: '#0ea5e9', roof: '#18181b', rim: 'aero', headStyle: 'sipit', tailStyle: 'vert', cladding: true },
    raize12:      { a: 'compact_suv',  w: '#f1f5f9', roof: '#0f172a', headStyle: 'sipit', tailStyle: 'vert', cladding: true },
    agyagr:       { a: 'agya_ayla',    w: '#f8fafc', roof: '#111827', caliper: '#ef4444', rim: 'sport', headStyle: 'sipit', tailStyle: 'vert' },
    aylam:        { a: 'agya_ayla',    w: '#cbd5e1', rim: 'alloy5', headStyle: 'sipit', tailStyle: 'vert' },
    xpandercross: { a: 'xpander',      w: '#d6cbb8', roof: '#18181b', headStyle: 'sipit', tailStyle: 'boomerang', cladding: true },
    livina:       { a: 'avanza_mpv',   w: '#e2e8f0', headStyle: 'sipit', tailStyle: 'strip', chromeWin: true },
    seltos:       { a: 'compact_suv',  w: '#475569', roof: '#18181b', rim: 'alloy10', headStyle: 'sipit', tailStyle: 'strip', cladding: true },
    almaz:        { a: 'lsuv',         w: '#1e293b', roof: '#18181b', chromeWin: true, headStyle: 'sipit', tailStyle: 'strip', cladding: true },
    corollacross: { a: 'compact_suv',  w: '#f1f5f9', roof: '#111827', rim: 'alloy10', headStyle: 'sipit', tailStyle: 'strip', cladding: true },
    fortuner24:   { a: 'fortuner',     w: '#f1f5f9', headStyle: 'sipit', tailStyle: 'strip', cladding: true, flare: true },
    fortunergr:   { a: 'fortuner',     w: '#f8fafc', roof: '#111827', caliper: '#ef4444', rim: 'sport', headStyle: 'sipit', tailStyle: 'strip', cladding: true, flare: true },
    pajeroexceed: { a: 'pajerosport',  w: '#cbd5e1', headStyle: 'sipit', tailStyle: 'vert', cladding: true, flare: true },
    pajerodakar4x4:{ a: 'pajerosport', w: '#111827', caliper: '#ef4444', rim: 'sport', headStyle: 'sipit', tailStyle: 'vert', cladding: true, flare: true },
    dolphin:      { a: 'binguoev',     w: '#f8fafc', roof: '#38bdf8', ev: true },
    airevlr:      { a: 'airev',        w: '#93c5fd', roof: '#1e293b' },
    vf5:          { a: 'compact_suv',  w: '#facc15', roof: '#18181b', rim: 'aero', ev: true, headStyle: 'sipit', tailStyle: 'strip', cladding: true },
    /* P339: 60 Mobil Terbaru Rilis 2018–2020 */
    t120ss:       { a: 'carry',        w: '#f8fafc', headStyle: 'tegak', tailStyle: 'vert' },
    dfsksupercab: { a: 'granmax',      w: '#e2e8f0', headStyle: 'sipit', tailStyle: 'vert' },
    tatasuperace: { a: 'granmax',      w: '#f1f5f9', headStyle: 'tegak', tailStyle: 'vert' },
    formo_pu:     { a: 'granmax',      w: '#cbd5e1', headStyle: 'sipit', tailStyle: 'vert' },
    dfskdiesel:   { a: 'traga',        w: '#cbd5e1', headStyle: 'sipit', tailStyle: 'vert' },
    k2700:        { a: 'traga',        w: '#f8fafc', headStyle: 'tegak', tailStyle: 'vert' },
    dmax_sc:      { a: 'triton_sc',    w: '#e2e8f0', headStyle: 'sipit', tailStyle: 'vert', flare: true },
    navara_sc:    { a: 'triton_sc',    w: '#cbd5e1', headStyle: 'sipit', tailStyle: 'vert', flare: true },
    ranger_xl:    { a: 'hilux_rangga', w: '#f1f5f9', headStyle: 'tegak', tailStyle: 'vert', flare: true },
    colorado_lt:  { a: 'triton_sc',    w: '#dc2626', headStyle: 'sipit', tailStyle: 'vert', flare: true },
    datsungo:     { a: 'calya_sigra',  w: '#cbd5e1', headStyle: 'sipit', tailStyle: 'vert' },
    wagonr:       { a: 'agya_ayla',    w: '#94a3b8', headStyle: 'tegak', tailStyle: 'vert' },
    confero19:    { a: 'avanza_mpv',   w: '#991b1b', headStyle: 'sipit', tailStyle: 'vert' },
    sirion18:     { a: 'brio',         w: '#0284c7', headStyle: 'sipit', tailStyle: 'strip' },
    luxio19:      { a: 'hiace',        w: '#cbd5e1', headStyle: 'tegak', tailStyle: 'vert' },
    baleno20:     { a: 'brio',         w: '#334155', rim: 'alloy10', headStyle: 'sipit', tailStyle: 'strip' },
    glory560:     { a: 'lsuv',         w: '#b91c1c', roof: '#18181b', headStyle: 'sipit', tailStyle: 'strip', cladding: true },
    mobilio19:    { a: 'avanza_mpv',   w: '#dc2626', roof: '#18181b', headStyle: 'sipit', tailStyle: 'strip' },
    cortez19:     { a: 'innova_reborn',w: '#cbd5e1', chromeWin: true, headStyle: 'sipit', tailStyle: 'strip' },
    sienta19:     { a: 'ertiga',       w: '#f97316', headStyle: 'sipit', tailStyle: 'strip' },
    mazda2_19:    { a: 'brio',         w: '#991b1b', rim: 'alloy10', headStyle: 'sipit', tailStyle: 'strip' },
    trax19:       { a: 'compact_suv',  w: '#dc2626', cladding: true, headStyle: 'sipit', tailStyle: 'vert' },
    serena19:     { a: 'luxvan',       w: '#f8fafc', roof: '#18181b', headStyle: 'sipit', tailStyle: 'vert' },
    grandsedona19:{ a: 'staria',       w: '#334155', chromeWin: true, headStyle: 'sipit', tailStyle: 'strip' },
    eclipsecross: { a: 'coupe_suv',    w: '#991b1b', rim: 'sport', cladding: true, headStyle: 'sipit', tailStyle: 'strip' },
    xtrail19:     { a: 'flagship_suv', w: '#cbd5e1', cladding: true, headStyle: 'sipit', tailStyle: 'boomerang' },
    forester19:   { a: 'flagship_suv', w: '#15803d', cladding: true, headStyle: 'sipit', tailStyle: 'boomerang' },
    cx5_19:       { a: 'coupe_suv',    w: '#7f1d1d', chromeWin: true, rim: 'alloy10', headStyle: 'sipit', tailStyle: 'strip' },
    tiguan19:     { a: 'flagship_suv', w: '#f8fafc', chromeWin: true, headStyle: 'sipit', tailStyle: 'strip', cladding: true },
    bmwx1_19:     { a: 'compact_suv',  w: '#1e3a8a', chromeWin: true, headStyle: 'sipit', tailStyle: 'strip', cladding: true },
    minicooper19: { a: 'mini_hatch',   w: '#dc2626', roof: '#f8fafc', headStyle: 'bulat', tailStyle: 'vert' },
    golfgti19:    { a: 'brio',         w: '#f8fafc', roof: '#18181b', rim: 'sport', caliper: '#ef4444', headStyle: 'sipit', tailStyle: 'strip' },
    cx9_19:       { a: 'flagship_suv', w: '#991b1b', chromeWin: true, rim: 'alloy10', headStyle: 'sipit', tailStyle: 'strip' },
    lexusux19:    { a: 'coupe_suv',    w: '#f97316', chromeWin: true, headStyle: 'sipit', tailStyle: 'strip', cladding: true },
    mercc300:     { a: 'sedan_exec',   w: '#e2e8f0', rim: 'sport', caliper: '#ef4444', headStyle: 'sipit', tailStyle: 'strip' },
    audiq5_19:    { a: 'flagship_suv', w: '#475569', chromeWin: true, headStyle: 'sipit', tailStyle: 'strip' },
    bmw530i:      { a: 'sedan_exec',   w: '#1e293b', rim: 'alloy10', chromeWin: true, headStyle: 'sipit', tailStyle: 'strip' },
    merce300:     { a: 'sedan_exec',   w: '#18181b', rim: 'alloy10', chromeWin: true, headStyle: 'sipit', tailStyle: 'strip' },
    bmwz4_19:     { a: 'gt_euro',      w: '#dc2626', rim: 'sport', caliper: '#ef4444', headStyle: 'sipit', tailStyle: 'strip' },
    macans19:     { a: 'urus_suv',     w: '#1e3a8a', rim: 'sport', caliper: '#ef4444', headStyle: 'bulat', tailStyle: 'strip' },
    cayman718:    { a: 'porsche911',   w: '#facc15', rim: 'sport', caliper: '#ef4444', headStyle: 'bulat', tailStyle: 'strip' },
    bmwm4_19:     { a: 'gt_euro',      w: '#facc15', roof: '#18181b', rim: 'sport', caliper: '#38bdf8', headStyle: 'sipit', tailStyle: 'strip' },
    mercs450:     { a: 'sedan_exec',   w: '#111827', chromeWin: true, rim: 'alloy10', headStyle: 'sipit', tailStyle: 'strip' },
    panamera19:   { a: 'taycan_ev',    w: '#cbd5e1', chromeWin: true, rim: 'sport', caliper: '#84cc16', headStyle: 'bulat', tailStyle: 'strip' },
    bmwi8_19:     { a: 'ferrari_mid',  w: '#f8fafc', roof: '#18181b', rim: 'aero', caliper: '#38bdf8', ev: true, headStyle: 'sipit', tailStyle: 'strip' },
    taycan20:     { a: 'taycan_ev',    w: '#f8fafc', rim: 'aero', caliper: '#facc15', ev: true, headStyle: 'piksel', tailStyle: 'strip' },
    rangerover19: { a: 'rolls_suv',    w: '#334155', roof: '#18181b', chromeWin: true, headStyle: 'sipit', tailStyle: 'vert' },
    astonvantage: { a: 'gt_euro',      w: '#15803d', rim: 'sport', caliper: '#facc15', headStyle: 'sipit', tailStyle: 'strip' },
    amggtr:       { a: 'gt_euro',      w: '#16a34a', rim: 'sport', caliper: '#facc15', headStyle: 'sipit', tailStyle: 'strip' },
    audir8_19:    { a: 'ferrari_mid',  w: '#3b82f6', rim: 'sport', caliper: '#ef4444', headStyle: 'sipit', tailStyle: 'strip' },
    urus19:       { a: 'urus_suv',     w: '#facc15', roof: '#18181b', rim: 'sport', caliper: '#facc15', headStyle: 'sipit', tailStyle: 'strip' },
    bentleymul:   { a: 'gt_euro',      w: '#1e3a5f', chromeWin: true, rim: 'alloy10', headStyle: 'bulat', tailStyle: 'strip' },
    portofino19:  { a: 'ferrari_mid',  w: '#dc2626', rim: 'sport', caliper: '#facc15', headStyle: 'sipit', tailStyle: 'bulat' },
    huracanevo:   { a: 'lambo_mid',    w: '#f97316', rim: 'sport', caliper: '#f97316', headStyle: 'sipit', tailStyle: 'strip' },
    mclaren720s:  { a: 'ferrari_mid',  w: '#ea580c', roof: '#18181b', rim: 'sport', caliper: '#f97316', headStyle: 'sipit', tailStyle: 'strip' },
    ferrarif8:    { a: 'ferrari_mid',  w: '#dc2626', rim: 'sport', caliper: '#facc15', headStyle: 'sipit', tailStyle: 'strip' },
    ferrari488pista:{ a: 'ferrari_mid',w: '#b91c1c', roof: '#f8fafc', rim: 'sport', caliper: '#facc15', headStyle: 'sipit', tailStyle: 'strip' },
    cullinan19:   { a: 'rolls_suv',    w: '#18181b', chromeWin: true, rim: 'alloy10', caliper: '#ef4444', headStyle: 'tegak', tailStyle: 'vert' },
    aventadorsvj: { a: 'lambo_mid',    w: '#16a34a', roof: '#18181b', rim: 'sport', caliper: '#22c55e', headStyle: 'sipit', tailStyle: 'strip' },
    phantom19:    { a: 'rolls_sedan',  w: '#1e293b', roof: '#cbd5e1', chromeWin: true, headStyle: 'tegak', tailStyle: 'vert' }
  };
  Object.keys(MOBIL_P221).forEach(function (k) { SPEK[k] = MOBIL_P221[k]; });
  /* P201: truk Hino long chassis untuk kerja supir distrik (Gudang Garam: kabin merah, boks silver; lainnya kabin putih/warna perusahaan) */
  SPEK.hino_gg = { a: 'hino_box', w: '#c62828', headStyle: 'tegak', tailStyle: 'vert', boxLabel: 'PT SURYA MADISTRINDO', boxStrip: '#b91c1c' };
  SPEK.hino_smp = { a: 'hino_box', w: '#e2e8f0', headStyle: 'tegak', tailStyle: 'vert', boxLabel: 'PT PANAMAS · SAMPOERNA', boxStrip: '#1e3a8a' };
  SPEK.hino_idf = { a: 'hino_box', w: '#fde047', headStyle: 'tegak', tailStyle: 'vert', boxLabel: 'INDOMARCO · INDOFOOD', boxStrip: '#dc2626' };
  SPEK.hino_wgs = { a: 'hino_box', w: '#f8fafc', headStyle: 'tegak', tailStyle: 'vert', boxLabel: 'SAYAP MAS · WINGS', boxStrip: '#2563eb' };
  SPEK.hino_lc = SPEK.hino_gg;

  /* P502: haluskan sudut tajam (pertemuan dua garis lurus) pada bentuk asli — siluet tetap, hanya sudut lebih halus & modern */
  function haluskanPath(d, rad) {
    var tok = String(d).match(/[MLCZ]|-?\d*\.?\d+/g); if (!tok) return d;
    var seg = [], i = 0, cmd = 'M', cur = null, start = null;
    while (i < tok.length) {
      var t = tok[i];
      if (/^[MLCZ]$/.test(t)) { cmd = t; i++; if (t === 'Z') seg.push({ c: 'Z' }); continue; }
      if (cmd === 'M') { cur = [+tok[i], +tok[i + 1]]; start = cur; seg.push({ c: 'M', p: cur }); i += 2; cmd = 'L'; }
      else if (cmd === 'L') { cur = [+tok[i], +tok[i + 1]]; seg.push({ c: 'L', p: cur }); i += 2; }
      else if (cmd === 'C') { var c1 = [+tok[i], +tok[i + 1]], c2 = [+tok[i + 2], +tok[i + 3]]; cur = [+tok[i + 4], +tok[i + 5]]; seg.push({ c: 'C', c1: c1, c2: c2, p: cur }); i += 6; }
      else i++;
    }
    var out = [], prev = null;
    function f(v) { return Math.round(v * 10) / 10; }
    for (var k = 0; k < seg.length; k++) {
      var s = seg[k], nx = seg[k + 1];
      if (s.c === 'M') { out.push('M ' + f(s.p[0]) + ',' + f(s.p[1])); prev = s.p; continue; }
      if (s.c === 'Z') { out.push('Z'); continue; }
      if (s.c === 'C') { out.push('C ' + f(s.c1[0]) + ',' + f(s.c1[1]) + ' ' + f(s.c2[0]) + ',' + f(s.c2[1]) + ' ' + f(s.p[0]) + ',' + f(s.p[1])); prev = s.p; continue; }
      if (s.c === 'L' && nx && nx.c === 'L') {
        var a = prev, b = s.p, c = nx.p;
        var l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]);
        var u1 = [(b[0] - a[0]) / (l1 || 1), (b[1] - a[1]) / (l1 || 1)], u2 = [(c[0] - b[0]) / (l2 || 1), (c[1] - b[1]) / (l2 || 1)];
        var dot = u1[0] * u2[0] + u1[1] * u2[1];
        if (dot < 0.97 && l1 > 2 && l2 > 2) {
          var r = Math.min(rad, l1 * 0.45, l2 * 0.45);
          var p1 = [b[0] - u1[0] * r, b[1] - u1[1] * r], p2 = [b[0] + u2[0] * r, b[1] + u2[1] * r];
          out.push('L ' + f(p1[0]) + ',' + f(p1[1]));
          out.push('C ' + f(p1[0] + u1[0] * r * 0.55) + ',' + f(p1[1] + u1[1] * r * 0.55) + ' ' + f(p2[0] - u2[0] * r * 0.55) + ',' + f(p2[1] - u2[1] * r * 0.55) + ' ' + f(p2[0]) + ',' + f(p2[1]));
          prev = b; continue;
        }
      }
      out.push('L ' + f(s.p[0]) + ',' + f(s.p[1])); prev = s.p;
    }
    return out.join(' ');
  }
  /* ---------- P512: ENGINE STUDIO VECTOR 400×180 — 26 MOBIL SULTAN (100% IDENTIK SVG DEALER & CANVAS JALAN) ---------- */
  function n1s(v) { return Math.round(v * 10) / 10; }
  function scalePath05(d) {
    return String(d).replace(/-?\d*\.?\d+/g, function (v) { return (parseFloat(v) * 0.5).toFixed(1); });
  }
  function arch400(wx, wy, ra, yB) {
    return ' L ' + n1s(wx + ra) + ',' + n1s(yB) +
      ' C ' + n1s(wx + ra) + ',' + n1s(wy - ra * 0.58) + ' ' + n1s(wx + ra * 0.58) + ',' + n1s(wy - ra) + ' ' + n1s(wx) + ',' + n1s(wy - ra) +
      ' C ' + n1s(wx - ra * 0.58) + ',' + n1s(wy - ra) + ' ' + n1s(wx - ra) + ',' + n1s(wy - ra * 0.58) + ' ' + n1s(wx - ra) + ',' + n1s(yB);
  }
  function well400(wx, wy, ra, yB) {
    var r = ra - 0.5;
    return 'M ' + n1s(wx - r) + ',' + n1s(yB) +
      ' C ' + n1s(wx - r) + ',' + n1s(wy - r * 0.58) + ' ' + n1s(wx - r * 0.58) + ',' + n1s(wy - r) + ' ' + n1s(wx) + ',' + n1s(wy - r) +
      ' C ' + n1s(wx + r * 0.58) + ',' + n1s(wy - r) + ' ' + n1s(wx + r) + ',' + n1s(wy - r * 0.58) + ' ' + n1s(wx + r) + ',' + n1s(yB) + ' Z';
  }
  function archLip400(wx, wy, ra, yB) {
    var r = ra + 2.1;
    return 'M ' + n1s(wx - r) + ',' + n1s(Math.min(yB - 2, wy + 2)) +
      ' C ' + n1s(wx - r) + ',' + n1s(wy - r * 0.62) + ' ' + n1s(wx - r * 0.62) + ',' + n1s(wy - r) + ' ' + n1s(wx) + ',' + n1s(wy - r) +
      ' C ' + n1s(wx + r * 0.62) + ',' + n1s(wy - r) + ' ' + n1s(wx + r) + ',' + n1s(wy - r * 0.62) + ' ' + n1s(wx + r) + ',' + n1s(Math.min(yB - 2, wy + 2));
  }
  var ST = {
    p: function (d, f, s, sw, a) { return { k: 'p', d: d, f: f || 'none', s: s || '', sw: sw || 0, a: a }; },
    c: function (x, y, r, f, s, sw, a) { return { k: 'c', x: x, y: y, r: r, f: f || 'none', s: s || '', sw: sw || 0, a: a }; },
    e: function (x, y, rx, ry, rot, f, s, sw, a) { return { k: 'e', x: x, y: y, rx: rx, ry: ry, rot: rot || 0, f: f || 'none', s: s || '', sw: sw || 0, a: a }; },
    r: function (x, y, w, h, rx, f, s, sw, a) { return { k: 'r', x: x, y: y, w: w, h: h, rx: rx || 0, f: f || 'none', s: s || '', sw: sw || 0, a: a }; },
    l: function (x1, y1, x2, y2, s, sw, a) { return { k: 'l', x1: x1, y1: y1, x2: x2, y2: y2, s: s || '#000', sw: sw || 1, a: a }; },
    t: function (x, y, tx, sz, f, fam) { return { k: 't', x: x, y: y, tx: tx, sz: sz, f: f || '#fff', fam: fam || 'serif' }; },
    g: function (clip, ops) { return { k: 'g', clip: clip, ops: ops }; },
    lg: function (x1, y1, x2, y2, st) { return { g: 'l', x1: x1, y1: y1, x2: x2, y2: y2, st: st }; },
    rg: function (x, y, r, st) { return { g: 'r', x: x, y: y, r: r, st: st }; }
  };
  function stParsePath(cx, d) {
    var tok = String(d).match(/[MLCQZmlcqz]|-?\d*\.?\d+/g);
    if (!tok) return;
    var i = 0, cmd = 'M';
    cx.beginPath();
    while (i < tok.length) {
      if (/^[MLCQZmlcqz]$/.test(tok[i])) { cmd = tok[i++]; if (cmd === 'Z' || cmd === 'z') cx.closePath(); continue; }
      if (cmd === 'M') { cx.moveTo(+tok[i++], +tok[i++]); cmd = 'L'; }
      else if (cmd === 'L') { cx.lineTo(+tok[i++], +tok[i++]); }
      else if (cmd === 'C') { cx.bezierCurveTo(+tok[i++], +tok[i++], +tok[i++], +tok[i++], +tok[i++], +tok[i++]); }
      else if (cmd === 'Q') { cx.quadraticCurveTo(+tok[i++], +tok[i++], +tok[i++], +tok[i++]); }
      else i++;
    }
  }
  function stFillC(cx, f) {
    if (!f || typeof f === 'string') return f;
    var gr = f.g === 'l' ? cx.createLinearGradient(f.x1, f.y1, f.x2, f.y2) : cx.createRadialGradient(f.x, f.y, 0, f.x, f.y, Math.max(0.5, f.r));
    for (var i = 0; i < f.st.length; i++) gr.addColorStop(f.st[i][0], f.st[i][1]);
    return gr;
  }
  function stCanvas(cx, ops) {
    for (var i = 0; i < ops.length; i++) {
      var s = ops[i];
      if (!s) continue;
      if (s.k === 'g') { cx.save(); stParsePath(cx, s.clip); cx.clip(); stCanvas(cx, s.ops); cx.restore(); continue; }
      if (s.a !== undefined && s.a !== 1) cx.globalAlpha = s.a;
      if (s.k === 'p') {
        stParsePath(cx, s.d);
        if (s.f && s.f !== 'none') { cx.fillStyle = stFillC(cx, s.f); cx.fill(); }
        if (s.sw) { cx.strokeStyle = stFillC(cx, s.s); cx.lineWidth = s.sw; cx.lineJoin = 'round'; cx.lineCap = 'round'; cx.stroke(); }
      } else if (s.k === 'c') {
        cx.beginPath(); cx.arc(s.x, s.y, Math.max(0.1, s.r), 0, Math.PI * 2);
        if (s.f && s.f !== 'none') { cx.fillStyle = stFillC(cx, s.f); cx.fill(); }
        if (s.sw) { cx.strokeStyle = stFillC(cx, s.s); cx.lineWidth = s.sw; cx.stroke(); }
      } else if (s.k === 'e') {
        cx.beginPath(); cx.ellipse(s.x, s.y, Math.max(0.1, s.rx), Math.max(0.1, s.ry), s.rot || 0, 0, Math.PI * 2);
        if (s.f && s.f !== 'none') { cx.fillStyle = stFillC(cx, s.f); cx.fill(); }
        if (s.sw) { cx.strokeStyle = stFillC(cx, s.s); cx.lineWidth = s.sw; cx.stroke(); }
      } else if (s.k === 'r') {
        var rx = Math.min(s.rx || 0, s.w * 0.5, s.h * 0.5);
        cx.beginPath();
        cx.moveTo(s.x + rx, s.y); cx.lineTo(s.x + s.w - rx, s.y);
        if (rx) cx.quadraticCurveTo(s.x + s.w, s.y, s.x + s.w, s.y + rx);
        cx.lineTo(s.x + s.w, s.y + s.h - rx);
        if (rx) cx.quadraticCurveTo(s.x + s.w, s.y + s.h, s.x + s.w - rx, s.y + s.h);
        cx.lineTo(s.x + rx, s.y + s.h);
        if (rx) cx.quadraticCurveTo(s.x, s.y + s.h, s.x, s.y + s.h - rx);
        cx.lineTo(s.x, s.y + rx);
        if (rx) cx.quadraticCurveTo(s.x, s.y, s.x + rx, s.y);
        cx.closePath();
        if (s.f && s.f !== 'none') { cx.fillStyle = stFillC(cx, s.f); cx.fill(); }
        if (s.sw) { cx.strokeStyle = stFillC(cx, s.s); cx.lineWidth = s.sw; cx.stroke(); }
      } else if (s.k === 'l') {
        cx.strokeStyle = stFillC(cx, s.s); cx.lineWidth = s.sw; cx.lineCap = 'round';
        cx.beginPath(); cx.moveTo(s.x1, s.y1); cx.lineTo(s.x2, s.y2); cx.stroke();
      } else if (s.k === 't') {
        cx.fillStyle = s.f; cx.font = '700 ' + s.sz + 'px ' + s.fam;
        cx.textAlign = 'center'; cx.textBaseline = 'middle';
        cx.fillText(s.tx, s.x, s.y);
        cx.textAlign = 'left'; cx.textBaseline = 'alphabetic';
      }
      if (s.a !== undefined && s.a !== 1) cx.globalAlpha = 1;
    }
  }
  function stSvgStop(off, col) {
    var m = /^rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([\d.]+)\s*\)$/i.exec(String(col));
    if (m) return '<stop offset="' + off + '" stop-color="rgb(' + m[1] + ',' + m[2] + ',' + m[3] + ')" stop-opacity="' + m[4] + '"/>';
    return '<stop offset="' + off + '" stop-color="' + col + '"/>';
  }
  function stSvg(ops, uid) {
    var defs = '', n = 0;
    function war(f) {
      if (!f || typeof f === 'string') return f || 'none';
      var id = uid + 'g' + (n++);
      var st = '';
      for (var j = 0; j < f.st.length; j++) st += stSvgStop(f.st[j][0], f.st[j][1]);
      if (f.g === 'l') defs += '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="' + n1s(f.x1) + '" y1="' + n1s(f.y1) + '" x2="' + n1s(f.x2) + '" y2="' + n1s(f.y2) + '">' + st + '</linearGradient>';
      else defs += '<radialGradient id="' + id + '" gradientUnits="userSpaceOnUse" cx="' + n1s(f.x) + '" cy="' + n1s(f.y) + '" r="' + n1s(Math.max(0.5, f.r)) + '">' + st + '</radialGradient>';
      return 'url(#' + id + ')';
    }
    function satu(s) {
      if (!s) return '';
      var a = (s.a !== undefined && s.a !== 1) ? ' opacity="' + s.a + '"' : '';
      if (s.k === 'g') {
        var cid = uid + 'c' + (n++);
        defs += '<clipPath id="' + cid + '"><path d="' + s.clip + '"/></clipPath>';
        return '<g clip-path="url(#' + cid + ')">' + s.ops.map(satu).join('') + '</g>';
      }
      if (s.k === 'p') return '<path d="' + s.d + '" fill="' + war(s.f) + '"' + (s.sw ? ' stroke="' + war(s.s) + '" stroke-width="' + n1s(s.sw) + '" stroke-linejoin="round" stroke-linecap="round"' : '') + a + '/>';
      if (s.k === 'c') return '<circle cx="' + n1s(s.x) + '" cy="' + n1s(s.y) + '" r="' + n1s(Math.max(0.1, s.r)) + '" fill="' + war(s.f) + '"' + (s.sw ? ' stroke="' + war(s.s) + '" stroke-width="' + n1s(s.sw) + '"' : '') + a + '/>';
      if (s.k === 'e') {
        var tr = s.rot ? ' transform="rotate(' + n1s(s.rot * 57.2958) + ' ' + n1s(s.x) + ' ' + n1s(s.y) + ')"' : '';
        return '<ellipse cx="' + n1s(s.x) + '" cy="' + n1s(s.y) + '" rx="' + n1s(s.rx) + '" ry="' + n1s(s.ry) + '"' + tr + ' fill="' + war(s.f) + '"' + (s.sw ? ' stroke="' + war(s.s) + '" stroke-width="' + n1s(s.sw) + '"' : '') + a + '/>';
      }
      if (s.k === 'r') return '<rect x="' + n1s(s.x) + '" y="' + n1s(s.y) + '" width="' + n1s(s.w) + '" height="' + n1s(s.h) + '"' + (s.rx ? ' rx="' + n1s(s.rx) + '"' : '') + ' fill="' + war(s.f) + '"' + (s.sw ? ' stroke="' + war(s.s) + '" stroke-width="' + n1s(s.sw) + '"' : '') + a + '/>';
      if (s.k === 'l') return '<line x1="' + n1s(s.x1) + '" y1="' + n1s(s.y1) + '" x2="' + n1s(s.x2) + '" y2="' + n1s(s.y2) + '" stroke="' + war(s.s) + '" stroke-width="' + n1s(s.sw) + '" stroke-linecap="round"' + a + '/>';
      if (s.k === 't') return '<text x="' + n1s(s.x) + '" y="' + n1s(s.y + s.sz * 0.34) + '" font-size="' + n1s(s.sz) + '" font-weight="700" font-family="' + s.fam + '" fill="' + s.f + '" text-anchor="middle">' + s.tx + '</text>';
      return '';
    }
    var body = ops.map(satu).join('');
    return '<defs>' + defs + '</defs>' + body;
  }

  /* Komponen studio otomotif reusable: spion 3D, gagang pintu, celah panel (shut-line), interior kabin, velg OEM 3D */
  function stMirror(o, x, y, w, gaya) {
    if (gaya === 'suv') {
      o.push(ST.p('M ' + n1s(x - 3) + ',' + n1s(y + 9) + ' L ' + n1s(x + 2) + ',' + n1s(y + 9) + ' L ' + n1s(x + 3) + ',' + n1s(y + 4) + ' L ' + n1s(x - 1) + ',' + n1s(y + 4) + ' Z', '#0f172a'));
      o.push(ST.p('M ' + n1s(x - 3) + ',' + n1s(y + 2) + ' C ' + n1s(x - 1) + ',' + n1s(y - 4) + ' ' + n1s(x + 11) + ',' + n1s(y - 4) + ' ' + n1s(x + 13) + ',' + n1s(y + 1) + ' C ' + n1s(x + 13) + ',' + n1s(y + 6) + ' ' + n1s(x + 3) + ',' + n1s(y + 7) + ' ' + n1s(x - 3) + ',' + n1s(y + 5) + ' Z', ST.lg(0, y - 4, 0, y + 7, [[0, geserHex(w, 45)], [0.55, w], [1, '#111827']]), 'rgba(9,13,22,0.75)', 0.9));
      o.push(ST.l(x + 2, y + 3.2, x + 11, y + 2.8, '#f59e0b', 1.1));
    } else if (gaya === 'lux') {
      o.push(ST.p('M ' + n1s(x - 2) + ',' + n1s(y + 7) + ' L ' + n1s(x + 4) + ',' + n1s(y + 7) + ' L ' + n1s(x + 3) + ',' + n1s(y + 3) + ' L ' + n1s(x - 1) + ',' + n1s(y + 3) + ' Z', '#0f172a'));
      o.push(ST.e(x + 6, y + 1, 8.2, 4.4, -0.08, ST.lg(0, y - 4, 0, y + 6, [[0, '#f8fafc'], [0.45, geserHex(w, 25)], [1, '#1e293b']]), 'rgba(15,23,42,0.75)', 0.85));
      o.push(ST.l(x + 2, y + 1.8, x + 12, y + 1.2, '#fde68a', 0.8));
    } else {
      o.push(ST.p('M ' + n1s(x) + ',' + n1s(y + 8) + ' L ' + n1s(x + 5) + ',' + n1s(y + 2) + ' L ' + n1s(x + 8) + ',' + n1s(y + 3) + ' L ' + n1s(x + 3) + ',' + n1s(y + 8) + ' Z', '#0f172a'));
      o.push(ST.p('M ' + n1s(x - 2) + ',' + n1s(y + 1) + ' C ' + n1s(x + 2) + ',' + n1s(y - 4) + ' ' + n1s(x + 12) + ',' + n1s(y - 3) + ' ' + n1s(x + 14) + ',' + n1s(y + 1) + ' C ' + n1s(x + 11) + ',' + n1s(y + 4.5) + ' ' + n1s(x + 3) + ',' + n1s(y + 4.5) + ' ' + n1s(x - 2) + ',' + n1s(y + 2.5) + ' Z', ST.lg(0, y - 4, 0, y + 5, [[0, geserHex(w, 55)], [0.55, w], [1, '#111827']]), 'rgba(9,13,22,0.78)', 0.85));
    }
  }
  function stHandle(o, x, y, gaya, col) {
    if (gaya === 'rr') {
      o.push(ST.r(x - 17, y, 14, 3.6, 1.4, '#e2e8f0', '#334155', 0.6));
      o.push(ST.r(x + 4, y, 14, 3.6, 1.4, '#e2e8f0', '#334155', 0.6));
      o.push(ST.l(x - 15, y + 1.2, x - 5, y + 1.2, '#ffffff', 0.7));
      o.push(ST.l(x + 6, y + 1.2, x + 16, y + 1.2, '#ffffff', 0.7));
    } else if (gaya === 'flush') {
      o.push(ST.r(x, y, 13, 2.8, 1.2, 'rgba(9,13,22,0.65)'));
      o.push(ST.r(x + 1, y + 0.5, 11, 1.6, 0.8, col || '#cbd5e1'));
    } else {
      o.push(ST.r(x - 1, y + 0.8, 15, 3.6, 1.5, 'rgba(2,6,23,0.42)'));
      o.push(ST.r(x, y, 13.5, 3.0, 1.3, col || '#e2e8f0', 'rgba(15,23,42,0.5)', 0.55));
      o.push(ST.l(x + 2, y + 0.9, x + 11.5, y + 0.9, 'rgba(255,255,255,0.65)', 0.65));
    }
  }
  function stSeam(o, x1, y1, x2, y2) {
    o.push(ST.l(x1, y1, x2, y2, 'rgba(2,6,23,0.48)', 1.05));
    o.push(ST.l(x1 + 1.1, y1, x2 + 1.1, y2, 'rgba(255,255,255,0.20)', 0.75));
  }
  function stSeamP(o, d) {
    o.push(ST.p(d, 'none', 'rgba(2,6,23,0.48)', 1.05));
  }
  function stInterior(o, gBox, gaya, acc) {
    var x0 = gBox[0], y0 = gBox[1], x1 = gBox[2], y1 = gBox[3];
    if (gaya === 'bucket') {
      var sx = x0 + (x1 - x0) * 0.34;
      o.push(ST.p('M ' + n1s(sx - 6) + ',' + n1s(y1 + 2) + ' L ' + n1s(sx) + ',' + n1s(y0 + 10) + ' C ' + n1s(sx + 2) + ',' + n1s(y0 + 6) + ' ' + n1s(sx + 10) + ',' + n1s(y0 + 6) + ' ' + n1s(sx + 12) + ',' + n1s(y0 + 11) + ' L ' + n1s(sx + 11) + ',' + n1s(y1 + 2) + ' Z', 'rgba(30,41,59,0.88)', acc || 'rgba(148,163,184,0.45)', 0.9));
      o.push(ST.p('M ' + n1s(x1 - 56) + ',' + n1s(y1 + 2) + ' L ' + n1s(x1 - 44) + ',' + n1s(y1 - 12) + ' L ' + n1s(x1 - 14) + ',' + n1s(y1 - 8) + ' L ' + n1s(x1 - 4) + ',' + n1s(y1 + 2) + ' Z', 'rgba(15,23,42,0.9)'));
      o.push(ST.l(x1 - 50, y1 - 11, x1 - 44, y1 - 1, '#475569', 2.2));
    } else if (gaya === 'exec') {
      var rx = x0 + (x1 - x0) * 0.30, fx = x0 + (x1 - x0) * 0.64;
      [rx, fx].forEach(function (hx) {
        o.push(ST.r(hx, y0 + 13, 13, 12, 4, 'rgba(30,41,59,0.78)', 'rgba(148,163,184,0.28)', 0.7));
        o.push(ST.p('M ' + n1s(hx - 4) + ',' + n1s(y1 + 2) + ' L ' + n1s(hx - 1) + ',' + n1s(y0 + 24) + ' L ' + n1s(hx + 16) + ',' + n1s(y0 + 25) + ' L ' + n1s(hx + 19) + ',' + n1s(y1 + 2) + ' Z', 'rgba(15,23,42,0.84)'));
      });
      o.push(ST.p('M ' + n1s(x1 - 42) + ',' + n1s(y1 + 2) + ' L ' + n1s(x1 - 30) + ',' + n1s(y1 - 13) + ' L ' + n1s(x1 - 8) + ',' + n1s(y1 - 10) + ' L ' + n1s(x1) + ',' + n1s(y1 + 2) + ' Z', 'rgba(15,23,42,0.92)'));
      o.push(ST.l(x1 - 34, y1 - 12, x1 - 29, y1 - 1, '#475569', 2.2));
    } else if (gaya === 'mpv') {
      var xs = [x0 + (x1 - x0) * 0.22, x0 + (x1 - x0) * 0.50, x0 + (x1 - x0) * 0.76];
      xs.forEach(function (hx) {
        o.push(ST.r(hx, y0 + 16, 13, 13, 4, 'rgba(30,41,59,0.76)', 'rgba(203,213,225,0.25)', 0.7));
        o.push(ST.p('M ' + n1s(hx - 3) + ',' + n1s(y1 + 2) + ' L ' + n1s(hx) + ',' + n1s(y0 + 29) + ' L ' + n1s(hx + 15) + ',' + n1s(y0 + 29) + ' L ' + n1s(hx + 18) + ',' + n1s(y1 + 2) + ' Z', 'rgba(15,23,42,0.84)'));
      });
      o.push(ST.p('M ' + n1s(x1 - 32) + ',' + n1s(y1 + 2) + ' L ' + n1s(x1 - 24) + ',' + n1s(y1 - 14) + ' L ' + n1s(x1 - 4) + ',' + n1s(y1 - 11) + ' L ' + n1s(x1 + 2) + ',' + n1s(y1 + 2) + ' Z', 'rgba(15,23,42,0.92)'));
    }
  }
  function rodaStudioOps(x, y, r, pt, style, cal) {
    var o = [];
    var rimR = r * (style === 'offroad_lux' ? 0.68 : style === 'rr_dish' ? 0.73 : 0.78);
    /* 1. Ban karet profil tipis + kilau dinding samping realistis */
    o.push(ST.c(x, y, r, ST.rg(x - r * 0.18, y - r * 0.22, r, [[0, '#2e343e'], [0.55, '#191d24'], [0.88, '#0c0e12'], [1, '#040507']])));
    o.push(ST.c(x, y, r * 0.89, 'none', 'rgba(255,255,255,0.08)', r * 0.08));
    o.push(ST.p('M ' + n1s(x - r * 0.86) + ',' + n1s(y - r * 0.34) + ' C ' + n1s(x - r * 0.72) + ',' + n1s(y - r * 0.84) + ' ' + n1s(x - r * 0.14) + ',' + n1s(y - r * 0.96) + ' ' + n1s(x + r * 0.34) + ',' + n1s(y - r * 0.87), 'none', 'rgba(255,255,255,0.20)', 1.2));
    /* 2. Inner barrel + cakram rem berlubang + kaliper Brembo/Keramik */
    o.push(ST.c(x, y, rimR, ST.rg(x, y, rimR, [[0, '#050609'], [0.8, '#0d1118'], [1, '#1e293b']])));
    if (style !== 'rr_dish') {
      o.push(ST.c(x, y, rimR * 0.77, ST.lg(x - rimR * 0.75, y - rimR * 0.75, x + rimR * 0.75, y + rimR * 0.75, [[0, '#d1d5db'], [0.35, '#6b7280'], [0.65, '#9ca3af'], [1, '#4b5563']])));
      o.push(ST.c(x, y, rimR * 0.64, 'none', 'rgba(15,23,42,0.34)', 0.7));
      o.push(ST.c(x, y, rimR * 0.50, 'none', 'rgba(15,23,42,0.28)', 0.6));
      for (var dh = 0; dh < 10; dh++) {
        var ha = pt * 0.5 + dh * Math.PI * 0.2;
        o.push(ST.c(x + Math.cos(ha) * rimR * 0.62, y + Math.sin(ha) * rimR * 0.62, 0.85, '#1f2937'));
      }
      o.push(ST.c(x, y, rimR * 0.36, '#27272a'));
      if (cal) {
        var r1 = rimR * 0.76, r2 = rimR * 0.45;
        o.push(ST.p('M ' + n1s(x + r1 * 0.60) + ',' + n1s(y - r1 * 0.80) + ' C ' + n1s(x + r1 * 0.98) + ',' + n1s(y - r1 * 0.45) + ' ' + n1s(x + r1 * 1.02) + ',' + n1s(y + r1 * 0.05) + ' ' + n1s(x + r1 * 0.96) + ',' + n1s(y + r1 * 0.28) + ' L ' + n1s(x + r2 * 0.96) + ',' + n1s(y + r2 * 0.28) + ' C ' + n1s(x + r2 * 1.0) + ',' + n1s(y) + ' ' + n1s(x + r2 * 0.92) + ',' + n1s(y - r2 * 0.4) + ' ' + n1s(x + r2 * 0.60) + ',' + n1s(y - r2 * 0.80) + ' Z', ST.lg(x, y - r1, x + r1, y + r1 * 0.3, [[0, geserHex(cal, 45)], [0.5, cal], [1, geserHex(cal, -45)]]), 'rgba(0,0,0,0.5)', 0.65));
        o.push(ST.c(x + rimR * 0.56, y - rimR * 0.22, 1.05, 'rgba(255,255,255,0.68)'));
      }
    }
    /* 3. Bibir velg 3D metalik */
    var lipG = (style === 'lambo_y' || style === 'black_mesh')
      ? ST.lg(x - rimR, y - rimR, x + rimR, y + rimR, [[0, '#a1a1aa'], [0.4, '#27272a'], [0.7, '#71717a'], [1, '#18181b']])
      : ST.lg(x - rimR, y - rimR, x + rimR, y + rimR, [[0, '#ffffff'], [0.45, '#94a3b8'], [0.75, '#e2e8f0'], [1, '#475569']]);
    o.push(ST.c(x, y, rimR, 'none', lipG, r * 0.095));
    /* 4. Palang velg 3D OEM asli (berputar sesuai pt) */
    var spkLight = ST.lg(x - rimR * 0.6, y - rimR * 0.8, x + rimR * 0.6, y + rimR * 0.8, [[0, '#f8fafc'], [0.48, '#cbd5e1'], [1, '#64748b']]);
    var spkDark = ST.lg(x - rimR * 0.6, y - rimR * 0.8, x + rimR * 0.6, y + rimR * 0.8, [[0, '#71717a'], [0.45, '#27272a'], [1, '#090b0f']]);
    if (style === 'lambo_y') {
      for (var k = 0; k < 5; k++) {
        var aY = pt + k * Math.PI * 2 / 5 - Math.PI / 2;
        [-0.24, 0.24].forEach(function (off) {
          var a2 = aY + off;
          o.push(ST.p('M ' + n1s(x + Math.cos(aY - 0.14) * rimR * 0.18) + ',' + n1s(y + Math.sin(aY - 0.14) * rimR * 0.18) +
            ' L ' + n1s(x + Math.cos(aY - 0.06) * rimR * 0.45) + ',' + n1s(y + Math.sin(aY - 0.06) * rimR * 0.45) +
            ' L ' + n1s(x + Math.cos(a2 - 0.06) * rimR * 0.95) + ',' + n1s(y + Math.sin(a2 - 0.06) * rimR * 0.95) +
            ' L ' + n1s(x + Math.cos(a2 + 0.06) * rimR * 0.95) + ',' + n1s(y + Math.sin(a2 + 0.06) * rimR * 0.95) +
            ' L ' + n1s(x + Math.cos(aY + 0.06) * rimR * 0.45) + ',' + n1s(y + Math.sin(aY + 0.06) * rimR * 0.45) +
            ' L ' + n1s(x + Math.cos(aY + 0.14) * rimR * 0.18) + ',' + n1s(y + Math.sin(aY + 0.14) * rimR * 0.18) + ' Z', spkDark, 'rgba(255,255,255,0.28)', 0.5));
        });
      }
      o.push(ST.c(x, y, rimR * 0.24, '#18181b'));
      o.push(ST.c(x, y, rimR * 0.17, 'none', '#ef4444', 1.3));
      o.push(ST.c(x, y, rimR * 0.08, '#facc15'));
    } else if (style === 'ferrari_star') {
      for (var kf = 0; kf < 5; kf++) {
        var aF = pt + kf * Math.PI * 2 / 5 - Math.PI / 2;
        o.push(ST.p('M ' + n1s(x + Math.cos(aF - 0.24) * rimR * 0.22) + ',' + n1s(y + Math.sin(aF - 0.24) * rimR * 0.22) +
          ' L ' + n1s(x + Math.cos(aF - 0.09) * rimR * 0.95) + ',' + n1s(y + Math.sin(aF - 0.09) * rimR * 0.95) +
          ' L ' + n1s(x + Math.cos(aF + 0.09) * rimR * 0.95) + ',' + n1s(y + Math.sin(aF + 0.09) * rimR * 0.95) +
          ' L ' + n1s(x + Math.cos(aF + 0.24) * rimR * 0.22) + ',' + n1s(y + Math.sin(aF + 0.24) * rimR * 0.22) + ' Z', spkLight, 'rgba(15,23,42,0.55)', 0.6));
        o.push(ST.l(x + Math.cos(aF) * rimR * 0.28, y + Math.sin(aF) * rimR * 0.28, x + Math.cos(aF) * rimR * 0.90, y + Math.sin(aF) * rimR * 0.90, '#ffffff', 0.8));
      }
      o.push(ST.c(x, y, rimR * 0.22, '#e2e8f0', '#475569', 0.6));
      o.push(ST.c(x, y, rimR * 0.13, '#facc15', '#713f12', 0.5));
    } else if (style === 'rr_dish') {
      o.push(ST.c(x, y, rimR * 0.94, ST.rg(x - 4, y - 4, rimR, [[0, '#ffffff'], [0.5, '#cbd5e1'], [0.85, '#64748b'], [1, '#334155']])));
      for (var kr = 0; kr < 7; kr++) {
        var aR = pt + kr * Math.PI * 2 / 7;
        o.push(ST.e(x + Math.cos(aR) * rimR * 0.64, y + Math.sin(aR) * rimR * 0.64, rimR * 0.17, rimR * 0.085, aR, '#0f172a', 'rgba(255,255,255,0.55)', 0.6));
      }
      /* Self-righting RR center cap (selalu tegak!) */
      o.push(ST.c(x, y, rimR * 0.29, '#0f172a', '#f8fafc', 1.0));
      o.push(ST.t(x, y, 'RR', rimR * 0.28, '#f8fafc', 'Georgia, serif'));
    } else if (style === 'mission_e') {
      for (var km = 0; km < 5; km++) {
        var aM = pt + km * Math.PI * 2 / 5 - Math.PI / 2;
        o.push(ST.p('M ' + n1s(x + Math.cos(aM - 0.18) * rimR * 0.22) + ',' + n1s(y + Math.sin(aM - 0.18) * rimR * 0.22) +
          ' L ' + n1s(x + Math.cos(aM - 0.22) * rimR * 0.95) + ',' + n1s(y + Math.sin(aM - 0.22) * rimR * 0.95) +
          ' L ' + n1s(x + Math.cos(aM + 0.15) * rimR * 0.95) + ',' + n1s(y + Math.sin(aM + 0.15) * rimR * 0.95) +
          ' L ' + n1s(x + Math.cos(aM + 0.18) * rimR * 0.22) + ',' + n1s(y + Math.sin(aM + 0.18) * rimR * 0.22) + ' Z', '#f8fafc', '#0f172a', 0.9));
        o.push(ST.p('M ' + n1s(x + Math.cos(aM - 0.05) * rimR * 0.34) + ',' + n1s(y + Math.sin(aM - 0.05) * rimR * 0.34) +
          ' L ' + n1s(x + Math.cos(aM - 0.10) * rimR * 0.84) + ',' + n1s(y + Math.sin(aM - 0.10) * rimR * 0.84) +
          ' L ' + n1s(x + Math.cos(aM + 0.04) * rimR * 0.84) + ',' + n1s(y + Math.sin(aM + 0.04) * rimR * 0.84) + ' Z', '#111827'));
      }
      o.push(ST.c(x, y, rimR * 0.21, '#111827', '#cbd5e1', 0.7));
      o.push(ST.c(x, y, rimR * 0.08, '#facc15'));
    } else if (style === 'black_mesh') {
      for (var kb = 0; kb < 7; kb++) {
        var aB = pt + kb * Math.PI * 2 / 7;
        [-0.14, 0.14].forEach(function (of) {
          o.push(ST.l(x + Math.cos(aB) * rimR * 0.2, y + Math.sin(aB) * rimR * 0.2, x + Math.cos(aB + of) * rimR * 0.95, y + Math.sin(aB + of) * rimR * 0.95, '#3f3f46', 1.8));
          o.push(ST.l(x + Math.cos(aB) * rimR * 0.24, y + Math.sin(aB) * rimR * 0.24, x + Math.cos(aB + of) * rimR * 0.92, y + Math.sin(aB + of) * rimR * 0.92, 'rgba(255,255,255,0.22)', 0.55));
        });
      }
      o.push(ST.c(x, y, rimR * 0.22, '#18181b', '#71717a', 0.8));
      o.push(ST.c(x, y, rimR * 0.08, '#e2e8f0'));
    } else if (style === 'vip_chrome') {
      for (var kv = 0; kv < 12; kv++) {
        var aV = pt + kv * Math.PI * 2 / 12;
        o.push(ST.p('M ' + n1s(x + Math.cos(aV - 0.09) * rimR * 0.22) + ',' + n1s(y + Math.sin(aV - 0.09) * rimR * 0.22) +
          ' L ' + n1s(x + Math.cos(aV - 0.05) * rimR * 0.95) + ',' + n1s(y + Math.sin(aV - 0.05) * rimR * 0.95) +
          ' L ' + n1s(x + Math.cos(aV + 0.05) * rimR * 0.95) + ',' + n1s(y + Math.sin(aV + 0.05) * rimR * 0.95) +
          ' L ' + n1s(x + Math.cos(aV + 0.09) * rimR * 0.22) + ',' + n1s(y + Math.sin(aV + 0.09) * rimR * 0.22) + ' Z', (kv % 2 === 0) ? spkLight : '#334155'));
      }
      o.push(ST.c(x, y, rimR * 0.25, '#e2e8f0', '#475569', 0.6));
      o.push(ST.c(x, y, rimR * 0.09, '#0f172a'));
    } else if (style === 'offroad_lux') {
      for (var ko = 0; ko < 6; ko++) {
        var aO = pt + ko * Math.PI * 2 / 6;
        o.push(ST.p('M ' + n1s(x + Math.cos(aO - 0.22) * rimR * 0.24) + ',' + n1s(y + Math.sin(aO - 0.22) * rimR * 0.24) +
          ' L ' + n1s(x + Math.cos(aO - 0.14) * rimR * 0.94) + ',' + n1s(y + Math.sin(aO - 0.14) * rimR * 0.94) +
          ' L ' + n1s(x + Math.cos(aO + 0.14) * rimR * 0.94) + ',' + n1s(y + Math.sin(aO + 0.14) * rimR * 0.94) +
          ' L ' + n1s(x + Math.cos(aO + 0.22) * rimR * 0.24) + ',' + n1s(y + Math.sin(aO + 0.22) * rimR * 0.24) + ' Z', spkDark, '#94a3b8', 0.65));
      }
      o.push(ST.c(x, y, rimR * 0.27, '#334155', '#cbd5e1', 0.8));
      for (var lb = 0; lb < 6; lb++) { var ab = pt + lb * Math.PI / 3; o.push(ST.c(x + Math.cos(ab) * rimR * 0.17, y + Math.sin(ab) * rimR * 0.17, 1.0, '#cbd5e1')); }
    } else {
      /* multi_forged: 10-spoke twin-Y sculpted silver forged */
      for (var ku = 0; ku < 10; ku++) {
        var aU = pt + ku * Math.PI * 2 / 10;
        o.push(ST.p('M ' + n1s(x + Math.cos(aU - 0.11) * rimR * 0.20) + ',' + n1s(y + Math.sin(aU - 0.11) * rimR * 0.20) +
          ' L ' + n1s(x + Math.cos(aU - 0.05) * rimR * 0.95) + ',' + n1s(y + Math.sin(aU - 0.05) * rimR * 0.95) +
          ' L ' + n1s(x + Math.cos(aU + 0.05) * rimR * 0.95) + ',' + n1s(y + Math.sin(aU + 0.05) * rimR * 0.95) +
          ' L ' + n1s(x + Math.cos(aU + 0.11) * rimR * 0.20) + ',' + n1s(y + Math.sin(aU + 0.11) * rimR * 0.20) + ' Z', spkLight, 'rgba(15,23,42,0.4)', 0.45));
      }
      o.push(ST.c(x, y, rimR * 0.23, '#e2e8f0', '#475569', 0.6));
      for (var lu = 0; lu < 5; lu++) { var au = pt + lu * Math.PI * 0.4; o.push(ST.c(x + Math.cos(au) * rimR * 0.15, y + Math.sin(au) * rimR * 0.15, 0.95, '#334155')); }
      o.push(ST.c(x, y, rimR * 0.08, '#111827'));
    }
    return o;
  }

  /* ---------- 26 MODEL MOBIL SULTAN STUDIO 400×180 ---------- */
  var SULTAN_STUDIO = {
    /* 1. Lamborghini Aventador SVJ — 4.37:1 low wedge sejati, sayap swan-neck SVJ, louver V12, intake heksagonal */
    aventadorsvj: {
      wb: 88, wf: 308, wy: 136.5, wr: 27.5, ra: 30.8, yB: 156, y0: 76, shY: 112, rimS: 'lambo_y', caliper: '#22c55e', interior: 'bucket',
      gBox: [142, 80, 286, 108], head: [340, 126, 36, 10], drvX: 218, drvY: 100, paxX: 0,
      body: 'M 18,153 C 14,144 16,118 22,110 C 28,107 40,105 56,102 L 100,95 L 160,77 C 180,74 212,75 236,83 C 258,90 278,99 294,102 C 308,99 328,101 348,110 L 382,130 C 390,135 391,146 387,154 L 382,156' + arch400(308, 136.5, 30.8, 156) + arch400(88, 136.5, 30.8, 156) + ' L 18,153 Z',
      glass: 'M 138,104 L 168,81 C 186,78.5 214,79.5 234,86.5 C 254,93.5 270,101 286,106 L 222,106 L 154,105 Z',
      pillars: [[222, 83, 5, 24, 5]],
      back: function (o, w) {
        o.push(ST.p('M 28,109 L 23,86 L 29,86 L 34,108 Z', '#111827'));
        o.push(ST.p('M 44,105 L 41,86 L 46,86 L 49,104 Z', '#111827'));
        o.push(ST.p('M 10,82 L 54,85 C 57,85 57,89 55,90 L 12,88 C 9,88 8,84 10,82 Z', ST.lg(0, 81, 0, 91, [[0, '#374151'], [1, '#090b0f']])));
        o.push(ST.l(12, 83.5, 53, 86.2, w, 1.3));
        o.push(ST.p('M 8,80 L 25,82 L 23,95 L 10,92 Z', '#0f172a', '#475569', 0.8));
      },
      detail: function (o, w) {
        /* Carbon side skirt, chin splitter & rear diffuser */
        o.push(ST.p('M 120,148 L 275,149 L 275,157 L 120,156.5 Z', '#0f172a'));
        o.push(ST.l(120, 148.6, 275, 149.6, 'rgba(255,255,255,0.20)', 0.8));
        o.push(ST.p('M 340,150 L 392,151 L 389,157 L 340,157 Z', '#0b0d10'));
        o.push(ST.p('M 364,141 L 390,144 L 388,151 L 362,150 Z', '#090b0f'));
        o.push(ST.p('M 14,140 L 54,147 L 54,156 L 18,155 Z', '#090b0f'));
        for (var f = 0; f < 3; f++) o.push(ST.l(20 + f * 10, 145 + f * 1.5, 18 + f * 10, 155, '#334155', 1.0));
        /* V12 rear engine louver deck */
        o.push(ST.p('M 48,105 L 134,88 L 126,100 L 40,110 Z', '#0b0f17'));
        for (var lv = 0; lv < 4; lv++) o.push(ST.p('M ' + (58 + lv * 18) + ',' + (104 - lv * 3.5) + ' L ' + (73 + lv * 18) + ',' + (99 - lv * 3.5) + ' L ' + (71 + lv * 18) + ',' + (102.5 - lv * 3.5) + ' L ' + (56 + lv * 18) + ',' + (107.5 - lv * 3.5) + ' Z', '#334155'));
        /* Massive sculpted hexagonal V12 side air intake + splitter blade */
        o.push(ST.p('M 126,113 L 172,107 L 166,144 L 124,146 Z', ST.lg(126, 108, 172, 144, [[0, '#020408'], [0.6, '#111827'], [1, '#05070a']]), 'rgba(255,255,255,0.25)', 0.9));
        o.push(ST.p('M 127,128 L 169,124 L 168,128.5 L 126,132 Z', geserHex(w, 18)));
        o.push(ST.p('M 122,100 L 148,95 L 144,102 L 120,105 Z', '#090b0f'));
        /* Origami character crease + door shut-lines + SVJ badge */
        o.push(ST.p('M 172,107 L 268,113 L 348,123', 'none', 'rgba(255,255,255,0.52)', 1.2));
        o.push(ST.p('M 172,108.4 L 268,114.4 L 348,124.4', 'none', 'rgba(0,0,0,0.40)', 1.0));
        stSeam(o, 267, 107, 263, 148);
        o.push(ST.t(110, 106, 'SVJ', 6.5, '#f8fafc', 'system-ui, sans-serif'));
        /* Multi-element Y-LED Headlight & Y-LED Taillight */
        o.push(ST.p('M 338,122 L 378,133 L 374,140 L 336,129 Z', '#0b101b', '#475569', 0.8));
        o.push(ST.l(342, 125.5, 370, 134, '#f8fafc', 2.0));
        o.push(ST.l(368, 133.5, 376, 132, '#38bdf8', 1.4));
        o.push(ST.l(368, 133.5, 374, 137.5, '#38bdf8', 1.4));
        o.push(ST.p('M 18,113 L 46,112 L 44,119 L 17,120 Z', '#450a0a', '#991b1b', 0.7));
        o.push(ST.l(20, 116, 43, 115.2, '#f87171', 2.0));
        o.push(ST.l(22, 116, 40, 115.5, '#fecaca', 0.9));
        stMirror(o, 266, 98, w, 'sport');
      }
    },
    /* 2. Lamborghini Huracan EVO — kompak wedge V10 tanpa sayap tinggi, ducktail terintegrasi, intake segitiga */
    huracanevo: {
      wb: 94, wf: 306, wy: 136.5, wr: 27.5, ra: 30.8, yB: 156, y0: 76, shY: 112, rimS: 'lambo_y', caliper: '#f97316', interior: 'bucket',
      gBox: [146, 80, 286, 108], head: [338, 124, 36, 10], drvX: 220, drvY: 100, paxX: 0,
      body: 'M 24,153 C 20,144 22,120 30,111 L 52,107 L 98,96 L 164,77 C 184,74 216,76 240,84 C 260,91 278,99 294,102 C 308,99.5 326,102 346,111 L 378,129 C 385,134 386,145 382,154 L 377,156' + arch400(306, 136.5, 30.8, 156) + arch400(94, 136.5, 30.8, 156) + ' L 24,153 Z',
      glass: 'M 144,104 L 172,81 C 190,78.5 216,80 236,87 C 254,94 270,101 284,106 L 222,106 L 158,105 Z',
      pillars: [[224, 83, 5, 24, 5]],
      detail: function (o, w) {
        /* Integrated EVO ducktail lip + black diffuser */
        o.push(ST.p('M 26,107 L 58,104 L 56,109 L 26,112 Z', '#111827'));
        o.push(ST.p('M 126,149 L 273,149 L 273,157 L 126,156.5 Z', '#0f172a'));
        o.push(ST.p('M 338,150 L 385,151 L 382,157 L 338,157 Z', '#0b0d10'));
        o.push(ST.p('M 20,141 L 60,147 L 60,156 L 24,155 Z', '#090b0f'));
        /* Triangular Huracan side intake + body splitter */
        o.push(ST.p('M 134,114 L 168,110 L 161,142 L 132,143 Z', ST.lg(134, 110, 168, 142, [[0, '#020408'], [1, '#111827']]), 'rgba(255,255,255,0.25)', 0.9));
        o.push(ST.p('M 135,127 L 166,124 L 165,128 L 134,131 Z', geserHex(w, 22)));
        o.push(ST.p('M 168,110 L 266,115 L 340,124', 'none', 'rgba(255,255,255,0.48)', 1.1));
        stSeam(o, 264, 108, 260, 148);
        /* Double-Y Huracan LED Headlight & Taillight */
        o.push(ST.p('M 338,121 L 374,132 L 370,139 L 336,128 Z', '#0b101b', '#475569', 0.8));
        o.push(ST.l(341, 124.5, 368, 133, '#f8fafc', 1.9));
        o.push(ST.l(365, 132.5, 372, 131, '#bae6fd', 1.3));
        o.push(ST.p('M 26,114 L 50,113 L 49,120 L 25,120 Z', '#450a0a'));
        o.push(ST.l(28, 116.5, 48, 116, '#ef4444', 2.0));
        stMirror(o, 265, 98, w, 'sport');
      }
    },
    /* 3. Ferrari F8 Tributo — fender melengkung sensual Italia, S-duct nose, perisai kuning Scuderia, twin round tail, velg 5-bintang */
    ferrarif8: {
      wb: 90, wf: 306, wy: 136.5, wr: 27.5, ra: 30.8, yB: 156, y0: 76, shY: 112, rimS: 'ferrari_star', caliper: '#facc15', interior: 'bucket',
      gBox: [130, 81, 286, 108], head: [336, 116, 38, 12], drvX: 214, drvY: 100, paxX: 0,
      body: 'M 20,153 C 16,142 19,118 30,109 C 44,105 68,101 92,98 C 122,82 158,76 208,79 C 242,82 272,96 294,102 C 310,99 332,102 354,112 C 370,119 382,126 386,134 C 389,142 387,151 380,156' + arch400(306, 136.5, 30.8, 156) + arch400(90, 136.5, 30.8, 156) + ' L 20,153 Z',
      glass: 'M 128,103 C 148,84 176,81 212,83 C 238,85 264,96 286,106 L 222,106 Z',
      pillars: [[224, 84, 5, 23, 5]],
      detail: function (o, w) {
        /* Lexan louvered engine bay window */
        o.push(ST.p('M 42,108 L 124,93 L 118,102 L 36,112 Z', '#0f172a'));
        for (var lx = 0; lx < 3; lx++) o.push(ST.l(54 + lx * 20, 105 - lx * 3, 68 + lx * 20, 101 - lx * 3, '#475569', 1.1));
        /* Sculpted Ferrari curved rear-hip side intake + door flow line */
        o.push(ST.p('M 130,110 C 146,106 162,110 172,120 L 164,142 C 150,138 138,140 128,142 Z', ST.lg(130, 108, 172, 142, [[0, '#020408'], [1, '#111827']]), 'rgba(255,255,255,0.22)', 0.9));
        o.push(ST.p('M 170,120 C 206,115 240,123 272,137', 'none', 'rgba(255,255,255,0.42)', 1.2));
        o.push(ST.p('M 124,149 L 273,149 L 273,157 L 124,156.5 Z', '#0f172a'));
        o.push(ST.p('M 16,142 L 54,147 L 54,156 L 20,155 Z', '#090b0f'));
        o.push(ST.r(18, 147, 11, 5, 2, '#cbd5e1', '#334155', 0.7));
        stSeam(o, 265, 106, 262, 148);
        /* Iconic Yellow Scuderia Ferrari Fender Shield */
        o.push(ST.p('M 268,116 L 277,116 L 272.5,126 Z', '#facc15', '#713f12', 0.8));
        o.push(ST.c(272.5, 119.5, 1.3, '#0f172a'));
        /* Swept Ferrari L-LED Headlight & Twin Round Taillights */
        o.push(ST.p('M 336,113 C 350,113 366,119 377,129 L 370,133 C 358,125 346,121 334,121 Z', '#111827', '#475569', 0.7));
        o.push(ST.l(339, 116, 373, 128.5, '#f0f9ff', 2.0));
        o.push(ST.c(28, 116, 5.0, '#7f1d1d', '#ef4444', 2.0));
        o.push(ST.c(28, 116, 2.2, '#fecaca'));
        o.push(ST.c(40, 116, 4.2, '#7f1d1d', '#ef4444', 1.8));
        stMirror(o, 264, 97, w, 'sport');
      }
    },
    /* 4. Ferrari 488 Pista — striping balap Maranello putih-biru, intake terbelah, aero karbon trek agresif */
    ferrari488pista: {
      wb: 90, wf: 306, wy: 136.5, wr: 27.5, ra: 30.8, yB: 156, y0: 76, shY: 112, rimS: 'black_mesh', caliper: '#facc15', interior: 'bucket',
      gBox: [130, 81, 286, 108], head: [338, 116, 38, 12], drvX: 214, drvY: 100, paxX: 0,
      body: 'M 18,153 C 14,142 18,116 30,107 C 46,104 70,101 92,98 C 122,82 158,76 208,79 C 242,82 272,96 294,102 C 310,99 332,102 354,112 C 372,119 384,127 388,135 C 391,143 388,152 380,156' + arch400(306, 136.5, 30.8, 156) + arch400(90, 136.5, 30.8, 156) + ' L 18,153 Z',
      glass: 'M 128,103 C 148,84 176,81 212,83 C 238,85 264,96 286,106 L 222,106 Z',
      pillars: [[224, 84, 5, 23, 5]],
      detail: function (o, w) {
        /* Racing Maranello white-navy livery edge along hood + rocker pinstripe */
        o.push(ST.p('M 294,102 C 322,103 348,110 374,122 L 372,125 C 346,113 320,106 293,105 Z', '#f8fafc'));
        o.push(ST.p('M 294,105 C 320,106 346,113 372,125 L 371,127 C 345,115 319,108 293,107 Z', '#1e3a8a'));
        o.push(ST.l(124, 149.2, 274, 149.2, '#f8fafc', 1.3));
        /* Split Pista intercooler intake + track carbon aero skirts & front splitter */
        o.push(ST.p('M 128,110 L 172,109 L 164,142 L 126,142 Z', '#090b0f', '#475569', 0.9));
        o.push(ST.l(129, 125, 168, 124, '#e2e8f0', 1.8));
        o.push(ST.p('M 124,148 L 274,148 L 274,157 L 124,157 Z', '#0f172a'));
        o.push(ST.p('M 338,148 L 390,150 L 386,157 L 338,157 Z', '#0b0d10'));
        o.push(ST.p('M 16,142 L 54,147 L 54,156 L 18,155 Z', '#090b0f'));
        o.push(ST.r(18, 147, 11, 5, 2, '#cbd5e1', '#334155', 0.7));
        stSeam(o, 265, 106, 262, 148);
        o.push(ST.p('M 268,116 L 277,116 L 272.5,126 Z', '#facc15', '#713f12', 0.8));
        o.push(ST.p('M 338,114 L 378,128 L 372,133 L 336,121 Z', '#111827', '#475569', 0.7));
        o.push(ST.l(340, 116.5, 374, 128.5, '#f0f9ff', 2.0));
        o.push(ST.c(28, 116, 5.0, '#7f1d1d', '#ef4444', 2.0));
        o.push(ST.c(28, 116, 2.2, '#fecaca'));
        stMirror(o, 264, 97, '#111827', 'sport');
      }
    },
    /* 5. Ferrari Portofino — GT front-engine! Kap depan panjang, kabin mundur, insang belakang roda depan */
    portofino19: {
      wb: 92, wf: 310, wy: 136, wr: 28, ra: 31.2, yB: 155, y0: 74, shY: 112, rimS: 'ferrari_star', caliper: '#facc15', interior: 'bucket',
      gBox: [96, 80, 254, 106], head: [342, 116, 34, 10], drvX: 192, drvY: 98, paxX: 0,
      body: 'M 28,152 C 22,140 26,118 44,108 L 90,102 C 110,82 146,75 198,77 C 224,79 246,93 264,103 C 296,99 334,102 366,115 C 380,121 386,136 380,155' + arch400(310, 136, 31.2, 155) + arch400(92, 136, 31.2, 155) + ' L 28,152 Z',
      glass: 'M 96,102 C 116,84 148,80 194,81 C 216,83 236,94 254,103 Z',
      pillars: [[180, 82, 4.5, 21, 5]],
      detail: function (o, w) {
        /* Signature front-fender boomerang gill vent + Scuderia shield */
        o.push(ST.p('M 248,118 L 278,114 L 274,128 L 246,130 Z', '#090b0f', 'rgba(255,255,255,0.22)', 0.7));
        o.push(ST.p('M 140,128 C 184,122 224,119 260,117', 'none', 'rgba(255,255,255,0.38)', 1.1));
        o.push(ST.p('M 268,108 L 277,108 L 272.5,117 Z', '#facc15', '#713f12', 0.8));
        stSeam(o, 150, 104, 148, 147);
        stSeam(o, 250, 104, 246, 147);
        stHandle(o, 168, 111, 'flush', geserHex(w, 24));
        /* Front wide Ferrari GT mouth grille */
        o.push(ST.p('M 346,137 L 384,138 L 380,152 L 344,152 Z', '#090b0f', '#475569', 0.8));
        o.push(ST.l(347, 144, 382, 144.5, '#64748b', 0.9));
        o.push(ST.p('M 344,115 L 376,125 L 371,130 L 342,122 Z', '#111827'));
        o.push(ST.l(346, 117.5, 373, 126, '#f0f9ff', 1.9));
        o.push(ST.c(36, 115, 4.8, '#7f1d1d', '#ef4444', 1.9));
        o.push(ST.c(36, 115, 2.0, '#fecaca'));
        stMirror(o, 232, 95, w, 'sport');
      }
    },
    /* 6. McLaren 720S — kanopi kaca tetes air hitam, eye-socket headlamp, saluran udara pintu dihedral */
    mclaren720s: {
      wb: 90, wf: 308, wy: 136.5, wr: 27.5, ra: 30.8, yB: 156, y0: 74, shY: 112, rimS: 'multi_forged', caliper: '#f97316', interior: 'bucket',
      gBox: [112, 78, 294, 108], roof: '#0f172a', roofY: 86, head: [344, 116, 36, 12], drvX: 218, drvY: 98, paxX: 0,
      body: 'M 20,153 C 16,142 22,118 42,108 L 90,100 C 122,78 166,73 218,77 C 254,82 282,97 302,102 C 322,99 354,108 380,128 C 388,136 385,150 378,156' + arch400(308, 136.5, 30.8, 156) + arch400(90, 136.5, 30.8, 156) + ' L 20,153 Z',
      glass: 'M 112,102 C 136,80 176,76 218,80 C 248,84 274,97 294,107 Z',
      pillars: [[224, 82, 4.5, 25, 5]],
      detail: function (o, w) {
        /* Signature McLaren 720S Eye-Socket dark headlight cavity */
        o.push(ST.p('M 342,114 L 378,125 L 372,138 L 340,126 Z', '#07090d', '#334155', 0.9));
        o.push(ST.l(346, 121, 372, 129, '#f0f9ff', 2.2));
        /* Sculpted Dihedral Door Double-Skin Aero Channel */
        o.push(ST.p('M 134,108 C 176,105 230,111 268,127 L 254,135 C 216,121 174,121 128,129 Z', ST.lg(128, 105, 268, 135, [[0, '#020408'], [0.6, '#111827'], [1, '#090b0f']]), 'rgba(255,255,255,0.24)', 0.9));
        o.push(ST.p('M 24,104 L 62,103 L 60,108 L 24,109 Z', '#111827'));
        o.push(ST.p('M 20,144 L 54,148 L 54,156 L 22,155 Z', '#090b0f'));
        o.push(ST.p('M 124,149 L 274,149 L 274,157 L 124,157 Z', '#0f172a'));
        o.push(ST.l(22, 113, 46, 112.5, '#ef4444', 2.4));
        stSeam(o, 266, 108, 262, 148);
        stMirror(o, 268, 97, '#0f172a', 'sport');
      }
    },
    /* 7. Audi R8 V10 Performance — atap melengkung cab-forward + SIDEBLADE KARBON VERTIKAL ikonik */
    audir8_19: {
      wb: 94, wf: 306, wy: 136.5, wr: 27.5, ra: 30.8, yB: 156, y0: 74, shY: 112, rimS: 'multi_forged', caliper: '#ef4444', interior: 'bucket',
      gBox: [128, 78, 294, 106], head: [340, 118, 36, 10], drvX: 218, drvY: 98, paxX: 0,
      body: 'M 24,153 C 20,142 26,118 44,108 L 92,100 C 124,76 176,72 228,78 C 260,83 284,97 306,102 C 328,101 356,110 376,126 C 384,134 384,148 376,156' + arch400(306, 136.5, 30.8, 156) + arch400(94, 136.5, 30.8, 156) + ' L 24,153 Z',
      glass: 'M 128,101 C 152,80 188,76 224,80 C 250,84 274,96 294,106 Z',
      pillars: [[226, 81, 5, 25, 5]],
      back: function (o) {
        o.push(ST.l(36, 106, 33, 94, '#111827', 2.8));
        o.push(ST.p('M 22,92 L 54,94 L 52,99 L 22,97 Z', '#111827', '#475569', 0.7));
      },
      detail: function (o, w) {
        /* ICONIC AUDI R8 CARBON VERTICAL SIDEBLADE */
        o.push(ST.p('M 120,94 L 145,86 L 152,154 L 126,154 Z', ST.lg(120, 86, 152, 154, [[0, '#27272a'], [0.45, '#111827'], [1, '#090b0f']]), '#64748b', 1.0));
        o.push(ST.l(129, 96, 136, 150, 'rgba(255,255,255,0.18)', 1.2));
        /* Crisp Quattro shoulder crease + door seam */
        o.push(ST.l(152, 112, 340, 116, 'rgba(255,255,255,0.45)', 1.1));
        stSeam(o, 266, 106, 262, 150);
        stHandle(o, 166, 113, 'flush', geserHex(w, 20));
        /* Front honeycomb intake + Laser LED Headlight */
        o.push(ST.p('M 346,136 L 382,137 L 378,152 L 344,152 Z', '#090b0f', '#334155', 0.7));
        o.push(ST.p('M 340,118 L 374,124 L 370,130 L 338,125 Z', '#0f172a', '#475569', 0.7));
        o.push(ST.l(342, 121, 370, 126, '#f0f9ff', 2.0));
        o.push(ST.l(365, 125.5, 372, 124, '#38bdf8', 1.3));
        o.push(ST.p('M 26,113 L 50,113 L 48,119 L 26,119 Z', '#991b1b'));
        o.push(ST.l(28, 116, 47, 116, '#f87171', 2.0));
        stMirror(o, 264, 96, '#18181b', 'sport');
      }
    },
    /* 8. BMW i8 Roadster Hybrid — bodi berlapis hitam-putih + pilar C mengambang + rocker BIRU ELEKTRIK */
    bmwi8_19: {
      wb: 92, wf: 308, wy: 136.5, wr: 27.5, ra: 30.8, yB: 156, y0: 76, shY: 112, rimS: 'mission_e', caliper: '#0ea5e9', ev: true, interior: 'bucket',
      gBox: [124, 80, 294, 108], roof: '#0f172a', roofY: 86, head: [342, 120, 34, 9], drvX: 218, drvY: 98, paxX: 0,
      body: 'M 22,153 C 18,140 24,118 44,108 L 92,100 C 128,78 172,74 224,79 C 256,84 284,97 306,102 C 330,101 360,112 378,128 C 386,136 384,150 376,156' + arch400(308, 136.5, 30.8, 156) + arch400(92, 136.5, 30.8, 156) + ' L 22,153 Z',
      glass: 'M 124,102 C 148,82 184,79 220,82 C 248,86 274,97 294,107 Z',
      pillars: [[224, 82, 5, 25, 5]],
      detail: function (o, w) {
        /* Signature BMW i8 Black-Belt floating C-pillar + Electric Blue rocker */
        o.push(ST.p('M 72,104 L 132,88 L 140,110 L 80,118 Z', '#0f172a', '#334155', 0.9));
        o.push(ST.p('M 126,144 C 176,134 236,132 276,147 L 276,156 L 124,156 Z', ST.lg(124, 0, 276, 0, [[0, '#0284c7'], [0.5, '#38bdf8'], [1, '#0284c7']])));
        o.push(ST.p('M 126,148 L 275,149 L 275,156.5 L 126,156.5 Z', '#0f172a'));
        o.push(ST.p('M 346,132 L 382,134 L 378,146 L 346,144 Z', '#0b0d10', '#0ea5e9', 1.2));
        stSeam(o, 266, 108, 262, 148);
        o.push(ST.p('M 342,120 L 376,126 L 372,131 L 340,126 Z', '#0f172a'));
        o.push(ST.l(344, 123, 372, 127.5, '#e0f2fe', 2.0));
        o.push(ST.p('M 24,112 L 46,112 L 44,119 L 24,119 Z', '#991b1b'));
        o.push(ST.l(26, 115.5, 44, 115.5, '#ef4444', 2.0));
        stMirror(o, 266, 97, '#0f172a', 'sport');
      }
    },
    /* 9. Porsche 911 Carrera S (992) — flyline kubah ikonik tak terputus, lampu frog-eye 4-dot, lightbar 992 penuh */
    porsche911: {
      wb: 94, wf: 304, wy: 136, wr: 28, ra: 31.2, yB: 155, y0: 68, shY: 110, rimS: 'multi_forged', caliper: '#eab308', chromeWin: true, interior: 'bucket',
      gBox: [104, 75, 288, 105], head: [336, 108, 26, 12], drvX: 210, drvY: 96, paxX: 0,
      body: 'M 24,152 C 18,138 22,118 38,108 C 68,98 96,86 128,74 C 156,67 192,67 228,74 C 256,81 280,96 306,104 C 330,101 358,108 376,123 C 385,133 382,148 374,155' + arch400(304, 136, 31.2, 155) + arch400(94, 136, 31.2, 155) + ' L 24,152 Z',
      glass: 'M 104,102 C 132,80 172,74 220,78 C 244,81 268,94 288,104 Z',
      pillars: [[182, 77, 4.5, 26, 5]],
      detail: function (o, w) {
        /* Signature 911 Oval Frog-Eye Headlamp with 4-point LED Matrix */
        o.push(ST.p('M 336,110 C 342,104 354,105 360,112 C 360,118 348,120 340,116 Z', '#0f172a', '#64748b', 0.9));
        o.push(ST.p('M 339,111 C 344,107 353,108 357,113 C 357,116.5 348,117.5 342,115 Z', '#dbeafe'));
        o.push(ST.c(345, 111.5, 1.3, '#ffffff')); o.push(ST.c(351, 112.2, 1.3, '#ffffff'));
        o.push(ST.c(346, 114.8, 1.1, '#ffffff')); o.push(ST.c(352, 115.2, 1.1, '#ffffff'));
        /* Signature 992 full-width crisp red LED lightbar */
        o.push(ST.r(24, 114, 32, 5.5, 2, '#7f1d1d'));
        o.push(ST.l(25, 116.8, 54, 116.8, '#ef4444', 2.4));
        o.push(ST.l(26, 116.8, 52, 116.8, '#fee2e2', 1.0));
        /* Front active intake slats & rear sports diffuser */
        o.push(ST.p('M 346,135 L 380,135 L 376,150 L 344,150 Z', '#090b0f'));
        o.push(ST.l(347, 140, 378, 140, '#334155', 1.1)); o.push(ST.l(346, 145, 377, 145, '#334155', 1.1));
        o.push(ST.p('M 22,143 L 56,146 L 56,155 L 24,154 Z', '#111827'));
        o.push(ST.e(30, 150, 4.5, 3.0, 0, '#e2e8f0', '#334155', 0.8));
        /* Door shut-lines, flush 992 pop-out handle & sport mirror */
        stSeam(o, 158, 103, 154, 149);
        stSeam(o, 260, 105, 256, 149);
        stHandle(o, 198, 111, 'flush', geserHex(w, 20));
        stMirror(o, 260, 96, w, 'sport');
      }
    },
    /* 10. Porsche 718 Cayman GTS — lebih ringkas dari 911 + INTAKE MID-ENGINE HITAM khas di belakang pintu */
    cayman718: {
      wb: 98, wf: 300, wy: 136, wr: 28, ra: 31.2, yB: 155, y0: 72, shY: 112, rimS: 'black_mesh', caliper: '#ef4444', interior: 'bucket',
      gBox: [110, 78, 280, 105], head: [330, 110, 26, 11], drvX: 206, drvY: 96, paxX: 0,
      body: 'M 34,152 C 28,138 32,118 48,108 L 92,96 C 120,80 156,72 212,76 C 244,81 270,96 296,104 C 320,101 350,108 368,123 C 376,133 373,148 364,155' + arch400(300, 136, 31.2, 155) + arch400(98, 136, 31.2, 155) + ' L 34,152 Z',
      glass: 'M 110,102 C 134,82 170,77 212,80 C 236,83 258,95 278,104 Z',
      pillars: [[180, 79, 4.5, 24, 5]],
      detail: function (o, w) {
        /* Signature 718 Cayman Mid-Engine Side Air Intake behind door */
        o.push(ST.p('M 134,112 L 164,110 L 160,136 L 132,136 Z', '#090b0f', '#475569', 0.9));
        o.push(ST.l(136, 123, 161, 122, '#475569', 1.6));
        stSeam(o, 165, 103, 162, 148);
        stSeam(o, 256, 105, 252, 148);
        stHandle(o, 196, 112, 'flush', geserHex(w, 20));
        o.push(ST.p('M 330,111 C 336,106 348,107 354,113 C 353,118 342,119 334,116 Z', '#0f172a', '#64748b', 0.8));
        o.push(ST.l(334, 112.5, 350, 114.5, '#f0f9ff', 2.0));
        o.push(ST.r(34, 114, 26, 5.5, 2, '#7f1d1d'));
        o.push(ST.l(36, 116.8, 58, 116.8, '#ef4444', 2.2));
        o.push(ST.p('M 338,136 L 370,137 L 366,150 L 336,150 Z', '#090b0f'));
        o.push(ST.p('M 32,144 L 62,147 L 62,155 L 34,154 Z', '#111827'));
        stMirror(o, 254, 96, w, 'sport');
      }
    },
    /* 11. Mercedes-AMG GT R Pro — KAP MESIN SANGAT PANJANG (cab-way-back!), Panamericana grille, insang karbon, sayap GT3 */
    amggtr: {
      wb: 88, wf: 314, wy: 136, wr: 28, ra: 31.2, yB: 155, y0: 76, shY: 112, rimS: 'black_mesh', caliper: '#facc15', interior: 'bucket',
      gBox: [88, 80, 230, 105], head: [346, 110, 32, 9], drvX: 174, drvY: 96, paxX: 0,
      body: 'M 28,152 C 22,138 26,118 46,108 L 76,101 C 96,81 128,75 180,77 C 202,79 220,93 236,102 L 368,108 C 382,114 386,134 378,155' + arch400(314, 136, 31.2, 155) + arch400(88, 136, 31.2, 155) + ' L 28,152 Z',
      glass: 'M 88,102 C 108,84 136,80 176,81 C 196,83 212,94 228,103 Z',
      pillars: [[154, 82, 4.5, 21, 5]],
      back: function (o) {
        o.push(ST.l(38, 106, 40, 88, '#0f172a', 3.0));
        o.push(ST.p('M 20,84 L 60,87 L 58,92.5 L 20,90 Z', '#111827', '#475569', 0.8));
      },
      detail: function (o, w) {
        /* Signature AMG Front Fender Carbon Gill Vent with chrome fins */
        o.push(ST.p('M 248,113 L 274,113 L 270,130 L 244,130 Z', '#090b0f', '#475569', 0.7));
        o.push(ST.l(246, 118.5, 272, 118.5, '#cbd5e1', 1.6));
        o.push(ST.l(245, 124, 271, 124, '#cbd5e1', 1.6));
        /* Vertical Chrome Panamericana Grille at Nose */
        o.push(ST.p('M 370,120 L 385,122 L 383,146 L 368,146 Z', '#0b0d10', '#cbd5e1', 0.9));
        for (var pg = 0; pg < 4; pg++) o.push(ST.l(372.5 + pg * 3.2, 123, 372.5 + pg * 3.2, 143, '#e2e8f0', 1.1));
        /* Carbon Aero Splitter & Side Skirt */
        o.push(ST.p('M 344,148 L 386,149 L 383,156 L 344,156 Z', '#0f172a'));
        o.push(ST.p('M 122,148 L 280,148 L 280,156 L 122,156 Z', '#0f172a'));
        stSeam(o, 136, 103, 134, 148);
        stSeam(o, 238, 104, 234, 148);
        stHandle(o, 152, 112, 'flush', geserHex(w, 25));
        /* Multi-element AMG LED Headlamp & Sleek Taillamp */
        o.push(ST.p('M 346,111 L 376,114 L 374,120 L 346,118 Z', '#0f172a', '#475569', 0.7));
        o.push(ST.l(348, 114, 374, 116, '#f0f9ff', 2.0));
        o.push(ST.p('M 28,112 L 52,112 L 50,117.5 L 28,117.5 Z', '#7f1d1d'));
        o.push(ST.l(30, 114.8, 50, 114.8, '#ef4444', 2.0));
        stMirror(o, 212, 95, '#111827', 'sport');
      }
    },
    /* 12. Aston Martin Vantage — kap clamshell panjang, side strake perak khas Aston, buritan ducktail naik */
    astonvantage: {
      wb: 92, wf: 310, wy: 136, wr: 28, ra: 31.2, yB: 155, y0: 74, shY: 112, rimS: 'multi_forged', caliper: '#facc15', interior: 'bucket',
      gBox: [96, 80, 260, 105], head: [346, 116, 30, 8], drvX: 196, drvY: 96, paxX: 0,
      body: 'M 28,152 C 22,138 28,116 46,105 L 84,99 C 112,79 152,74 208,78 C 232,82 252,96 270,104 L 370,114 C 382,122 384,140 376,155' + arch400(310, 136, 31.2, 155) + arch400(92, 136, 31.2, 155) + ' L 28,152 Z',
      glass: 'M 96,102 C 120,83 156,79 204,81 C 224,83 244,95 260,104 Z',
      pillars: [[176, 81, 4.5, 22, 5]],
      detail: function (o, w) {
        /* Signature Aston Martin Horizontal Silver Side Strake */
        o.push(ST.p('M 206,120 L 276,115 L 276,123 L 206,125 Z', '#090b0f'));
        o.push(ST.l(206, 122, 276, 117.5, '#e2e8f0', 2.0));
        /* Wide Aston DB-style Low Grille */
        o.push(ST.p('M 352,132 L 382,133 L 378,150 L 350,150 Z', '#090b0f', '#475569', 0.8));
        o.push(ST.l(352, 138, 381, 139, '#475569', 1.0)); o.push(ST.l(351, 144, 380, 145, '#475569', 1.0));
        stSeam(o, 148, 104, 145, 148);
        stSeam(o, 252, 106, 248, 148);
        stHandle(o, 168, 111, 'flush', '#e2e8f0');
        o.push(ST.p('M 346,115 L 375,119 L 371,124 L 344,121 Z', '#0f172a'));
        o.push(ST.l(348, 117.5, 372, 121, '#f0f9ff', 1.9));
        o.push(ST.l(28, 110, 50, 108.5, '#ef4444', 2.6));
        stMirror(o, 238, 96, w, 'sport');
      }
    },
    /* 13. BMW M4 Competition Coupe — 2-pintu 3-box sejati, atap karbon hitam, Hofmeister kink, insang M & strip tricolor */
    bmwm4_19: {
      wb: 92, wf: 310, wy: 136, wr: 28, ra: 31.2, yB: 155, y0: 62, shY: 108, rimS: 'black_mesh', caliper: '#38bdf8', interior: 'exec',
      gBox: [88, 68, 280, 99], roof: '#111827', roofY: 69, head: [346, 110, 28, 9], drvX: 212, drvY: 92, paxX: 0,
      body: 'M 24,152 C 20,138 22,114 34,102 L 76,97 L 112,65 C 144,59 216,59 244,69 L 292,99 L 370,108 C 380,114 382,136 374,155' + arch400(310, 136, 31.2, 155) + arch400(92, 136, 31.2, 155) + ' L 24,152 Z',
      glass: 'M 88,99 L 120,70 C 148,65 212,65 236,72 L 280,99 Z',
      pillars: [[188, 67, 5.5, 32, 4]],
      detail: function (o, w) {
        /* Carbon M4 lip spoiler + M fender breather gill */
        o.push(ST.p('M 24,97 L 52,98 L 50,103 L 24,102 Z', '#111827'));
        o.push(ST.p('M 258,116 L 268,116 L 264,134 L 254,134 Z', '#0f172a', '#475569', 0.7));
        /* Iconic BMW Kidney Grille + M Tricolor Stripes */
        o.push(ST.p('M 366,116 L 381,117 L 379,136 L 366,135 Z', '#0b0d10', '#e2e8f0', 1.1));
        o.push(ST.l(370, 119, 370, 133, '#38bdf8', 1.7));
        o.push(ST.l(373, 119, 373, 133, '#1d4ed8', 1.7));
        o.push(ST.l(376, 119, 376, 133, '#ef4444', 1.7));
        /* Character crease + door seams + handle + M wing mirror */
        o.push(ST.l(46, 108, 342, 112, 'rgba(255,255,255,0.42)', 1.1));
        stSeam(o, 162, 100, 160, 149);
        stSeam(o, 256, 101, 254, 149);
        stHandle(o, 178, 109, 'bar', geserHex(w, 25));
        o.push(ST.p('M 346,110 L 373,112 L 371,118 L 346,117 Z', '#0f172a', '#475569', 0.7));
        o.push(ST.l(348, 113, 371, 114.5, '#f0f9ff', 2.0));
        o.push(ST.p('M 24,106 L 46,107 L 44,115 L 24,114 Z', '#991b1b'));
        o.push(ST.l(26, 110.5, 44, 111, '#ef4444', 2.2));
        stMirror(o, 258, 92, '#111827', 'sport');
      }
    },
    /* 14. Bentley Continental GT W12 — 2-pintu GT Inggris panjang berwibawa, lampu bulat kristal, gril matrix tegak */
    bentleymul: {
      wb: 94, wf: 308, wy: 136, wr: 28, ra: 31.2, yB: 155, y0: 66, shY: 108, rimS: 'multi_forged', chromeWin: true, interior: 'bucket',
      gBox: [96, 70, 262, 100], head: [346, 109, 24, 12], drvX: 200, drvY: 92, paxX: 0,
      body: 'M 24,152 C 20,138 24,114 40,104 L 82,99 C 110,72 152,65 212,67 C 236,71 256,86 274,99 L 368,105 C 378,111 381,134 374,155' + arch400(308, 136, 31.2, 155) + arch400(94, 136, 31.2, 155) + ' L 24,152 Z',
      glass: 'M 98,99 C 122,76 158,71 210,73 C 228,75 246,87 262,99 Z',
      pillars: [[180, 73, 4.5, 26, 4]],
      detail: function (o, w) {
        /* Upright Bentley Chrome Matrix Grille */
        o.push(ST.p('M 366,111 L 380,112 L 378,147 L 366,147 Z', ST.lg(366, 0, 380, 0, [[0, '#94a3b8'], [0.5, '#f8fafc'], [1, '#64748b']]), '#334155', 1.0));
        for (var bg = 0; bg < 5; bg++) o.push(ST.l(368, 116 + bg * 6.4, 378, 116.5 + bg * 6.4, '#475569', 0.8));
        /* Twin Crystal-Cut Round Bentley Headlamps */
        o.push(ST.c(356, 116, 6.4, '#0f172a', '#cbd5e1', 1.1));
        o.push(ST.c(356, 116, 4.2, '#e0f2fe'));
        o.push(ST.c(356, 116, 1.7, '#ffffff'));
        /* Signature Bentley Power-Line + Rear Haunch + Chrome Lower Sill + B-Wing Vent */
        o.push(ST.p('M 66,111 C 108,103 152,108 258,113', 'none', 'rgba(255,255,255,0.52)', 1.6));
        o.push(ST.l(128, 148, 274, 148, '#f1f5f9', 2.4));
        o.push(ST.r(250, 119, 13, 12, 2, '#e2e8f0', '#475569', 0.8));
        o.push(ST.l(252, 125, 261, 125, '#334155', 1.1));
        stSeam(o, 154, 100, 152, 147);
        stSeam(o, 246, 101, 242, 147);
        stHandle(o, 174, 109, 'bar', '#e2e8f0');
        o.push(ST.e(36, 115, 9.5, 4.4, 0, '#991b1b', '#e2e8f0', 1.0));
        o.push(ST.e(36, 115, 7.0, 2.1, 0, '#ef4444'));
        stMirror(o, 244, 91, w, 'lux');
      }
    },
    /* 15. Porsche Taycan Turbo S (EV) — fastback 4-pintu super rendah, air-curtain vertikal, velg Mission-E 5-bilah */
    taycan20: {
      wb: 90, wf: 312, wy: 136, wr: 28, ra: 31.2, yB: 155, y0: 66, shY: 110, rimS: 'mission_e', caliper: '#facc15', ev: true, interior: 'exec',
      gBox: [88, 72, 298, 102], head: [344, 110, 28, 9], drvX: 222, drvY: 94, paxX: 148,
      body: 'M 22,152 C 18,138 24,116 40,106 L 80,94 C 112,70 168,65 232,69 C 264,74 292,93 318,103 C 344,104 370,113 382,128 C 386,139 381,150 372,155' + arch400(312, 136, 31.2, 155) + arch400(90, 136, 31.2, 155) + ' L 22,152 Z',
      glass: 'M 88,101 C 116,78 168,72 228,75 C 252,78 276,92 298,102 Z',
      pillars: [[192, 74, 5.5, 27, 4], [134, 78, 4.5, 23, 4]],
      detail: function (o, w) {
        /* Signature Taycan Slim Vertical Teardrop Air-Curtain under Flat 4-Point Headlight */
        o.push(ST.p('M 358,118 L 368,119 L 364,142 L 356,140 Z', '#090b0f'));
        o.push(ST.p('M 346,110 L 372,113 L 370,119 L 346,118 Z', '#0f172a', '#475569', 0.7));
        o.push(ST.l(349, 114.5, 369, 116, '#e0f2fe', 2.2));
        o.push(ST.p('M 346,147 L 381,148 L 377,155 L 346,155 Z', '#0f172a'));
        /* Front fender EV charge-port crease + vertical aero exit */
        o.push(ST.l(268, 118, 264, 138, '#0f172a', 2.6));
        o.push(ST.p('M 124,148 L 278,148 L 278,156 L 124,156 Z', '#0f172a'));
        /* Full-width Taycan red LED rear blade */
        o.push(ST.l(24, 114, 52, 114, '#ef4444', 3.2));
        o.push(ST.l(26, 114, 50, 114, '#fee2e2', 1.2));
        stSeam(o, 128, 102, 126, 147);
        stSeam(o, 194, 102, 192, 148);
        stSeam(o, 260, 104, 258, 148);
        stHandle(o, 152, 110, 'flush', geserHex(w, 24));
        stHandle(o, 214, 110, 'flush', geserHex(w, 24));
        stMirror(o, 264, 94, w, 'sport');
      }
    },
    /* 16. Porsche Panamera 4 E-Hybrid — 4-pintu executive lebih panjang + kaliper hijau Acid Green E-Hybrid */
    panamera19: {
      wb: 86, wf: 316, wy: 136, wr: 28, ra: 31.2, yB: 155, y0: 62, shY: 108, rimS: 'multi_forged', caliper: '#84cc16', chromeWin: true, interior: 'exec',
      gBox: [80, 68, 300, 100], head: [346, 110, 28, 10], drvX: 222, drvY: 92, paxX: 144,
      body: 'M 18,152 C 16,136 20,112 34,102 L 72,93 C 104,66 164,61 232,65 C 264,71 292,91 318,101 L 374,111 C 384,119 384,138 376,155' + arch400(316, 136, 31.2, 155) + arch400(86, 136, 31.2, 155) + ' L 18,152 Z',
      glass: 'M 80,99 C 108,74 164,68 228,70 C 254,74 278,89 300,99 Z',
      pillars: [[192, 70, 5.5, 29, 4], [130, 75, 4.5, 24, 4]],
      detail: function (o, w) {
        o.push(ST.p('M 262,114 L 274,114 L 270,136 L 258,136 Z', '#0f172a', '#475569', 0.7));
        o.push(ST.p('M 346,111 L 372,114 L 370,121 L 346,119 Z', '#0f172a', '#64748b', 0.8));
        o.push(ST.l(348, 114.5, 370, 116.5, '#e0f2fe', 2.0));
        o.push(ST.l(20, 112, 50, 112, '#ef4444', 3.4));
        o.push(ST.l(22, 112, 48, 112, '#fee2e2', 1.1));
        o.push(ST.p('M 352,134 L 382,134 L 378,149 L 350,149 Z', '#0b0d10'));
        o.push(ST.l(122, 148, 282, 148, '#e2e8f0', 1.8));
        stSeam(o, 126, 100, 124, 147);
        stSeam(o, 194, 100, 192, 148);
        stSeam(o, 258, 102, 256, 148);
        stHandle(o, 150, 108, 'bar', geserHex(w, 22));
        stHandle(o, 214, 108, 'bar', geserHex(w, 22));
        stMirror(o, 264, 92, w, 'lux');
      }
    },
    /* 17. Lamborghini Urus — Super-SUV coupe tajam agresif (proporsi 2.9:1 asli), atap hitam, lengkung spakbor hitam, Y-DRL */
    urus19: {
      wb: 100, wf: 302, wy: 134, wr: 30, ra: 33.4, yB: 149, y0: 46, shY: 98, rimS: 'lambo_y', caliper: '#facc15', interior: 'exec',
      gBox: [74, 56, 294, 90], roof: '#111827', roofY: 54, head: [338, 100, 32, 9], drvX: 230, drvY: 82, paxX: 158,
      body: 'M 32,147 C 26,130 30,104 46,88 L 96,50 C 128,45 224,45 258,56 L 306,86 L 368,97 C 378,105 379,130 370,149' + arch400(302, 134, 33.4, 149) + arch400(100, 134, 33.4, 149) + ' L 32,147 Z',
      glass: 'M 74,89 L 106,57 C 138,53 222,53 250,62 L 294,89 Z',
      pillars: [[194, 55, 6, 34, 4], [132, 56, 5.5, 33, 4]],
      detail: function (o, w) {
        /* Smooth Black Overfender Arch Trim + Gloss Black Rocker */
        [100, 302].forEach(function (wx) {
          o.push(ST.p(archLip400(wx, 134, 34.4, 149), 'none', '#111827', 3.8));
        });
        o.push(ST.r(135, 144, 132, 6.5, 2, '#111827'));
        /* Urus front fender vent + hexagonal front intake + Y-LED headlamp */
        o.push(ST.p('M 250,103 L 265,101 L 262,119 L 248,119 Z', '#0b0d10', '#475569', 0.8));
        o.push(ST.p('M 338,119 L 375,119 L 371,144 L 338,144 Z', '#0b0d10', '#334155', 0.8));
        o.push(ST.p('M 338,100 L 370,104 L 368,111 L 338,108 Z', '#0f172a', '#475569', 0.7));
        o.push(ST.l(341, 104, 366, 107, '#f0f9ff', 2.0));
        o.push(ST.p('M 32,96 L 56,96 L 54,104 L 32,104 Z', '#991b1b'));
        o.push(ST.l(34, 100, 53, 100, '#ef4444', 2.2));
        /* Origami waist crease + door seams + handles + mirror */
        o.push(ST.l(60, 99, 336, 104, 'rgba(255,255,255,0.45)', 1.2));
        stSeam(o, 138, 90, 136, 143);
        stSeam(o, 198, 90, 196, 143);
        stSeam(o, 258, 91, 256, 143);
        stHandle(o, 158, 101, 'bar', geserHex(w, 24));
        stHandle(o, 214, 101, 'bar', geserHex(w, 24));
        stMirror(o, 260, 81, '#111827', 'suv');
      }
    },
    /* 18. Porsche Macan S — compact sport-SUV proporsional (2.85:1) + SIDEBLADE HITAM pintu bawah khas Macan */
    macans19: {
      wb: 104, wf: 296, wy: 134.5, wr: 29.5, ra: 32.8, yB: 149, y0: 44, shY: 96, rimS: 'multi_forged', caliper: '#ef4444', chromeWin: true, interior: 'exec',
      gBox: [78, 52, 286, 89], head: [328, 99, 26, 11], drvX: 224, drvY: 80, paxX: 156,
      body: 'M 42,147 C 36,128 42,102 58,87 L 98,50 C 126,43 224,43 254,54 L 296,87 C 324,91 350,99 360,115 C 366,128 362,142 356,149' + arch400(296, 134.5, 32.8, 149) + arch400(104, 134.5, 32.8, 149) + ' L 42,147 Z',
      glass: 'M 78,89 C 98,62 126,52 224,52 C 244,54 266,68 286,89 Z',
      pillars: [[192, 52, 6, 37, 4], [130, 55, 5.5, 34, 4]],
      detail: function (o, w) {
        /* Signature Porsche Macan Textured Black Lower Sideblade */
        o.push(ST.p('M 140,130 L 260,128 L 260,143 L 140,143 Z', '#18181b', '#3f3f46', 0.9));
        o.push(ST.l(142, 132, 258, 130, 'rgba(255,255,255,0.18)', 0.9));
        /* Frog-eye Macan LED Headlamp + Full-width Red Lightbar */
        o.push(ST.p('M 328,100 C 336,97 348,100 352,106 C 350,111 338,112 328,108 Z', '#0f172a', '#64748b', 0.8));
        o.push(ST.l(332, 104, 348, 106, '#e0f2fe', 2.0));
        o.push(ST.l(42, 98, 66, 98, '#ef4444', 3.2));
        o.push(ST.l(44, 98, 64, 98, '#fee2e2', 1.1));
        o.push(ST.p('M 332,126 L 361,126 L 357,143 L 330,143 Z', '#0b0d10'));
        stSeam(o, 140, 90, 138, 143);
        stSeam(o, 196, 90, 194, 143);
        stSeam(o, 254, 91, 252, 143);
        stHandle(o, 158, 100, 'bar', geserHex(w, 22));
        stHandle(o, 212, 100, 'bar', geserHex(w, 22));
        stMirror(o, 256, 80, w, 'suv');
      }
    },
    /* 19. Mercedes-AMG G 63 — 100% kotak legendaris proporsi 2.47:1 asli! Ban serep, sein atas fender, lampu bulat, knalpot samping AMG */
    mercg63: {
      wb: 114, wf: 294, wy: 133.5, wr: 30.5, ra: 34.0, yB: 146, y0: 28, shY: 92, rimS: 'black_mesh', caliper: '#ef4444', interior: 'exec',
      gBox: [76, 36, 270, 79], head: [332, 88, 18, 18], drvX: 226, drvY: 66, paxX: 158,
      body: 'M 64,146 L 64,30 C 68,26 250,26 260,32 L 278,79 L 348,83 C 355,87 355,126 350,146' + arch400(294, 133.5, 34.0, 146) + arch400(114, 133.5, 34.0, 146) + ' L 64,146 Z',
      glass: 'M 76,79 L 76,36 L 252,36 L 268,79 Z',
      pillars: [[192, 36, 8.5, 43, 0], [128, 36, 8, 43, 0]],
      back: function (o) {
        /* Signature G-Wagon Rear-Mounted Hard Spare Tire Cover */
        o.push(ST.p('M 36,68 L 63,68 L 63,134 L 36,134 C 31,134 31,68 36,68 Z', ST.lg(32, 0, 63, 0, [[0, '#334155'], [0.4, '#0f172a'], [1, '#1e293b']]), '#64748b', 1.1));
        o.push(ST.r(39, 76, 17, 50, 3, '#27272a', '#52525b', 0.8));
      },
      detail: function (o, w) {
        /* ICONIC Top-of-Fender Amber Turn Signal Pod */
        o.push(ST.r(322, 76, 14, 7, 2, '#f59e0b', '#7c2d12', 0.9));
        o.push(ST.l(324, 78.5, 334, 78.5, '#fef08a', 1.2));
        /* Iconic Round LED Halo Ring G-Class Headlamp */
        o.push(ST.c(344, 97, 9.0, '#0f172a', '#64748b', 1.0));
        o.push(ST.c(344, 97, 6.5, 'none', '#f0f9ff', 2.2));
        o.push(ST.c(344, 97, 3.0, '#e0f2fe'));
        /* Iconic Horizontal Black Protective Rub-Strip + Exposed Door Hinges */
        o.push(ST.r(65, 93, 286, 6.5, 1.5, '#090b0f', '#52525b', 0.8));
        o.push(ST.l(66, 94.8, 350, 94.8, 'rgba(255,255,255,0.22)', 0.9));
        [130, 194, 256].forEach(function (hx) {
          stSeam(o, hx, 81, hx, 142);
          if (hx < 250) {
            o.push(ST.r(hx - 2, 102, 6, 4.2, 1, '#3f3f46', '#71717a', 0.6));
            o.push(ST.r(hx - 2, 126, 6, 4.2, 1, '#3f3f46', '#71717a', 0.6));
          }
        });
        /* Running board + Twin Chrome Side-Exit AMG Exhaust Pipes! */
        o.push(ST.r(150, 144, 108, 6.5, 2, '#1f2937', '#64748b', 0.7));
        o.push(ST.c(164, 153, 3.8, '#e2e8f0', '#334155', 1.0));
        o.push(ST.c(164, 153, 1.8, '#0f172a'));
        o.push(ST.c(176, 153, 3.8, '#e2e8f0', '#334155', 1.0));
        o.push(ST.c(176, 153, 1.8, '#0f172a'));
        /* Rear taillight + handles + upright boxy mirror */
        o.push(ST.r(64, 112, 11, 13, 2, '#991b1b', '#fca5a5', 0.8));
        o.push(ST.r(66, 115, 7, 7, 1, '#ef4444'));
        stHandle(o, 148, 94, 'bar', '#52525b');
        stHandle(o, 210, 94, 'bar', '#52525b');
        stMirror(o, 256, 69, w, 'suv');
      }
    },
    /* 20. Rolls-Royce Cullinan Black Badge — SUV V12 berwibawa proporsi 2.75:1, kap panjang, Pantheon grille, Spirit of Ecstasy */
    cullinan19: {
      wb: 98, wf: 304, wy: 134, wr: 30, ra: 33.4, yB: 148, y0: 32, shY: 94, rimS: 'rr_dish', caliper: '#ef4444', chromeWin: true, interior: 'exec',
      gBox: [58, 42, 286, 84], head: [338, 92, 24, 10], drvX: 230, drvY: 72, paxX: 150,
      body: 'M 32,146 L 34,88 L 52,36 C 82,32 238,32 266,40 L 296,82 L 368,88 C 376,94 376,128 370,148' + arch400(304, 134, 33.4, 148) + arch400(98, 134, 33.4, 148) + ' L 32,146 Z',
      glass: 'M 58,84 L 68,42 L 256,42 L 286,84 Z',
      pillars: [[194, 42, 8.5, 42, 0], [122, 42, 7.5, 42, 0]],
      detail: function (o, w) {
        /* Towering Pantheon Vertical Chrome Grille + Spirit of Ecstasy */
        o.push(ST.p('M 362,90 L 376,91 L 375,139 L 362,139 Z', ST.lg(362, 0, 376, 0, [[0, '#94a3b8'], [0.45, '#ffffff'], [1, '#64748b']]), '#334155', 1.0));
        for (var rg = 0; rg < 5; rg++) o.push(ST.l(364.5 + rg * 2.4, 93, 364.5 + rg * 2.4, 136, '#475569', 0.9));
        o.push(ST.p('M 367,88 L 371,77 L 364,81 L 369,88 Z', '#f8fafc', '#94a3b8', 0.5));
        /* Rectangular Laser Headlight */
        o.push(ST.r(338, 93, 22, 10, 1.5, '#0f172a', '#cbd5e1', 1.1));
        o.push(ST.r(342, 96, 14, 4.5, 1, '#e0f2fe'));
        o.push(ST.c(352, 98.2, 2.0, '#ffffff'));
        /* Gold Coachline + Side-by-Side Suicide Coach Door Handles + Chrome Sill */
        o.push(ST.l(46, 95, 354, 95, '#e2c87d', 1.5));
        stSeam(o, 134, 86, 132, 142);
        stSeam(o, 196, 86, 196, 142);
        stSeam(o, 260, 86, 258, 142);
        stHandle(o, 196, 100, 'rr');
        o.push(ST.l(136, 142, 266, 142, '#e2e8f0', 2.4));
        /* Jewel Taillight + Lux Mirror */
        o.push(ST.r(33, 91, 13, 19, 2, '#991b1b', '#e2e8f0', 1.1));
        o.push(ST.r(36, 94.5, 7, 12, 1, '#ef4444'));
        stMirror(o, 260, 74, w, 'lux');
      }
    },
    /* 21. Rolls-Royce Phantom VIII Extended — limusin terpanjang, 2-warna silver-navy, Pantheon grille + Spirit of Ecstasy */
    phantom19: {
      wb: 84, wf: 318, wy: 135.5, wr: 28.5, ra: 31.8, yB: 154, y0: 50, shY: 104, rimS: 'rr_dish', chromeWin: true, interior: 'exec',
      gBox: [96, 56, 294, 92], head: [348, 100, 24, 10], drvX: 236, drvY: 82, paxX: 146,
      body: 'M 14,151 C 11,138 13,108 18,96 L 72,93 L 100,54 C 132,49 236,49 270,56 L 308,92 L 382,95 C 389,99 389,134 383,154' + arch400(318, 135.5, 31.8, 154) + arch400(84, 135.5, 31.8, 154) + ' L 14,151 Z',
      glass: 'M 94,92 L 114,59 C 144,54 232,54 262,60 L 294,91 Z',
      pillars: [[194, 56, 8, 36, 0]],
      roofPoly: 'M 0,48 L 392,48 L 392,98 L 304,96 L 266,57 L 102,55 L 74,94 L 0,94 Z',
      roof: '#cbd5e1',
      detail: function (o, w) {
        /* Two-tone silver upper hood cap strip */
        o.push(ST.p('M 294,92 L 382,95 L 382,100 L 294,97 Z', '#cbd5e1'));
        /* Towering Pantheon Vertical Chrome Grille + Spirit of Ecstasy */
        o.push(ST.p('M 376,95 L 390,96 L 389,145 L 376,145 Z', ST.lg(376, 0, 390, 0, [[0, '#94a3b8'], [0.45, '#ffffff'], [1, '#64748b']]), '#334155', 1.0));
        for (var rg = 0; rg < 5; rg++) o.push(ST.l(378.5 + rg * 2.4, 98, 378.5 + rg * 2.4, 142, '#475569', 0.9));
        o.push(ST.p('M 381,95 L 385,84 L 378,88 L 383,95 Z', '#f8fafc', '#94a3b8', 0.5));
        /* Rectangular Laser Headlight */
        o.push(ST.r(348, 100, 24, 10, 1.5, '#0f172a', '#e2e8f0', 1.2));
        o.push(ST.r(351, 103, 17, 4.5, 1, '#e0f2fe'));
        o.push(ST.c(363, 105.2, 2.0, '#ffffff'));
        /* Gold Coachline + Door Seams + Suicide Coach Handles + Full Chrome Sill */
        o.push(ST.l(26, 101.5, 368, 101.5, '#e2c87d', 1.5));
        stSeam(o, 120, 94, 118, 147);
        stSeam(o, 198, 94, 198, 148);
        stSeam(o, 272, 94, 270, 148);
        stHandle(o, 198, 107, 'rr');
        o.push(ST.l(120, 148, 282, 148, '#f1f5f9', 2.8));
        /* Sleek Jewel Phantom VIII Taillight + Two-Tone Mirror */
        o.push(ST.r(15, 100, 13, 18, 2, '#991b1b', '#e2e8f0', 1.2));
        o.push(ST.r(18, 103.5, 7, 11, 1, '#ef4444'));
        stMirror(o, 266, 86, '#cbd5e1', 'lux');
      }
    },
    /* 22. Range Rover Autobiography LWB — SUV Inggris monolitik (proporsi 2.65:1), atap hitam mengambang, 3 insang perak */
    rangerover19: {
      wb: 98, wf: 304, wy: 134, wr: 30, ra: 33.4, yB: 149, y0: 34, shY: 94, rimS: 'vip_chrome', interior: 'exec',
      gBox: [50, 42, 290, 84], roof: '#0f172a', roofY: 46, head: [338, 92, 28, 10], drvX: 230, drvY: 72, paxX: 152,
      body: 'M 32,147 C 28,128 30,98 38,82 L 56,38 C 84,34 242,34 270,42 L 300,82 L 366,88 C 374,94 374,128 366,149' + arch400(304, 134, 33.4, 149) + arch400(98, 134, 33.4, 149) + ' L 32,147 Z',
      glass: 'M 50,84 L 64,42 L 260,42 L 290,84 Z',
      pillars: [[196, 42, 8, 42, 0], [118, 42, 7.5, 42, 0]],
      detail: function (o, w) {
        /* Signature Range Rover Autobiography Vertical Chrome Door Gill Blade */
        o.push(ST.r(250, 93, 15, 34, 2, ST.lg(250, 0, 265, 0, [[0, '#cbd5e1'], [0.5, '#ffffff'], [1, '#94a3b8']]), '#475569', 0.8));
        for (var rg = 0; rg < 3; rg++) o.push(ST.l(253.5 + rg * 4.0, 97, 253.5 + rg * 4.0, 123, '#1e293b', 1.4));
        /* Clamshell continuous hood-to-tail beltline + chrome lower sill */
        o.push(ST.l(46, 90, 364, 90, 'rgba(255,255,255,0.48)', 1.5));
        o.push(ST.l(136, 143, 266, 143, '#e2e8f0', 2.4));
        /* Sleek Pixel LED Wraparound Headlight & Vertical Flush Taillight */
        o.push(ST.p('M 338,93 L 366,95 L 364,103 L 338,102 Z', '#0f172a', '#475569', 0.7));
        o.push(ST.l(340, 97.5, 364, 99, '#f0f9ff', 2.2));
        o.push(ST.r(32, 86, 11, 22, 2, '#0f172a'));
        o.push(ST.r(34, 89, 6, 16, 1, '#dc2626'));
        stSeam(o, 134, 86, 132, 142);
        stSeam(o, 198, 86, 196, 142);
        stSeam(o, 248, 86, 246, 142);
        stHandle(o, 154, 96, 'flush', '#e2e8f0');
        stHandle(o, 212, 96, 'flush', '#e2e8f0');
        stMirror(o, 260, 74, '#0f172a', 'suv');
      }
    },
    /* 23. Toyota Land Cruiser 300 GR Sport — SUV 4x4 kekar proporsi 2.55:1, kap datar berotot, gril 4-bilah raksasa */
    landcruiser: {
      wb: 102, wf: 300, wy: 133.5, wr: 30.5, ra: 34.0, yB: 147, y0: 30, shY: 92, rimS: 'offroad_lux', chromeWin: true, interior: 'exec',
      gBox: [54, 40, 286, 80], head: [334, 88, 28, 10], drvX: 228, drvY: 68, paxX: 156,
      body: 'M 36,146 C 34,126 36,94 44,78 L 60,34 C 88,30 236,30 264,38 L 298,78 L 362,84 C 370,90 370,126 364,147' + arch400(300, 133.5, 34.0, 147) + arch400(102, 133.5, 34.0, 147) + ' L 36,146 Z',
      glass: 'M 54,80 L 68,40 L 254,40 L 286,80 Z',
      pillars: [[196, 40, 7.5, 40, 0], [122, 40, 7.5, 40, 0]],
      back: function (o) {
        o.push(ST.r(74, 26, 174, 5, 2, '#334155', '#64748b', 0.7));
      },
      detail: function (o, w) {
        /* Bold 4-Bar Horizontal Land Cruiser 300 Grille */
        o.push(ST.p('M 352,90 L 369,91 L 368,130 L 352,130 Z', '#18181b', '#cbd5e1', 0.9));
        for (var lc = 0; lc < 4; lc++) o.push(ST.l(354, 95 + lc * 7.8, 368, 95.5 + lc * 7.8, '#e2e8f0', 2.0));
        /* High-set Triple-LED Headlight + Side Step + Front Skid Plate */
        o.push(ST.p('M 334,89 L 360,91 L 358,98 L 334,97 Z', '#0f172a', '#64748b', 0.7));
        o.push(ST.l(336, 93, 358, 94.5, '#f0f9ff', 2.2));
        o.push(ST.r(140, 145, 122, 6.2, 2, '#18181b', '#475569', 0.6));
        o.push(ST.p('M 342,139 L 366,139 L 362,148 L 342,148 Z', '#cbd5e1'));
        o.push(ST.r(36, 82, 14, 17, 2, '#991b1b'));
        o.push(ST.r(38, 85, 10, 6, 1, '#ef4444'));
        stSeam(o, 138, 82, 136, 143);
        stSeam(o, 198, 82, 196, 143);
        stSeam(o, 254, 82, 252, 143);
        stHandle(o, 156, 93, 'bar', '#e2e8f0');
        stHandle(o, 212, 93, 'bar', '#e2e8f0');
        stMirror(o, 256, 70, w, 'suv');
      }
    },
    /* 24. Toyota Alphard Executive Lounge — MPV VIP tinggi megah (proporsi 2.55:1 asli!), pilar B sirip hiu + krom Z-beltline + gril waterfall */
    alphard: {
      wb: 100, wf: 298, wy: 136, wr: 28, ra: 31.2, yB: 153, y0: 26, shY: 98, rimS: 'vip_chrome', chromeWin: true, interior: 'mpv',
      gBox: [48, 34, 312, 82], head: [326, 89, 32, 11], drvX: 256, drvY: 68, paxX: 158,
      body: 'M 38,151 C 32,140 32,108 36,78 L 42,34 C 46,27 64,26 84,26 L 270,26 L 320,80 L 358,89 C 366,96 366,134 360,153' + arch400(298, 136, 31.2, 153) + arch400(100, 136, 31.2, 153) + ' L 38,151 Z',
      glass: 'M 48,82 L 52,33 L 266,33 L 312,80 Z',
      pillars: [[146, 33, 8.5, 49, 0]],
      back: function (o, w) {
        o.push(ST.p('M 38,28 L 62,26 L 60,33 L 40,33 Z', geserHex(w, 12), 'rgba(15,23,42,0.5)', 0.7));
      },
      detail: function (o, w) {
        /* ICONIC ALPHARD FORWARD-SLANTED B-PILLAR SHARK-FIN + CHROME Z-BELTLINE MOLDING! */
        o.push(ST.p('M 212,83 L 228,31 L 241,31 L 225,83 Z', ST.lg(0, 31, 0, 83, [[0, geserHex(w, 28)], [0.5, w], [1, geserHex(w, -18)]]), '#94a3b8', 1.2));
        o.push(ST.p('M 50,82 L 212,82 L 228,33 L 266,33', 'none', '#f8fafc', 2.4));
        o.push(ST.p('M 225,82 L 312,81', 'none', '#e2e8f0', 2.0));
        /* Massive Gleaming Vertical Chrome Waterfall Grille */
        o.push(ST.p('M 350,91 L 367,92 L 366,148 L 350,148 Z', ST.lg(350, 0, 367, 0, [[0, '#64748b'], [0.45, '#ffffff'], [1, '#475569']]), '#334155', 0.9));
        for (var i = 0; i < 8; i++) o.push(ST.l(351, 96 + i * 6.5, 366, 96.5 + i * 6.5, '#64748b', 1.1));
        /* Sleek Triple-Projector Alphard LED Headlight */
        o.push(ST.p('M 326,89 L 354,91 L 352,101 L 326,99 Z', '#0f172a', '#cbd5e1', 0.8));
        for (var pr = 0; pr < 3; pr++) o.push(ST.r(330 + pr * 7.8, 92, 5.2, 4.5, 1, '#e0f2fe'));
        o.push(ST.l(327, 99, 352, 100.5, '#f8fafc', 1.5));
        /* Executive Sliding Door Track + Door Seams + Chrome Handles + Chrome Aero Skirt */
        o.push(ST.l(58, 89, 152, 89, 'rgba(15,23,42,0.42)', 1.5));
        stSeam(o, 150, 83, 148, 147);
        stSeam(o, 218, 83, 218, 148);
        stSeam(o, 282, 83, 280, 147);
        stHandle(o, 198, 94, 'bar', '#e2e8f0');
        stHandle(o, 234, 94, 'bar', '#e2e8f0');
        o.push(ST.l(134, 148, 264, 148, '#e2e8f0', 2.8));
        /* Chunky Wraparound Red Alphard Taillight + Executive Mirror */
        o.push(ST.p('M 36,75 L 58,77 L 56,94 L 35,92 Z', '#991b1b', '#cbd5e1', 0.8));
        o.push(ST.l(38, 81, 55, 82.5, '#fee2e2', 2.0));
        o.push(ST.l(38, 87, 54, 88.5, '#f87171', 2.0));
        stMirror(o, 274, 72, w, 'lux');
      }
    },
    /* 25. Toyota Vellfire Hybrid VIP — sporty dark-chrome twin (2.55:1), LAMPU 2-TINGKAT TERBELAH, pilar Z gelap */
    vellfire: {
      wb: 100, wf: 298, wy: 136, wr: 28, ra: 31.2, yB: 153, y0: 26, shY: 98, rimS: 'black_mesh', chromeWin: true, interior: 'mpv',
      gBox: [48, 34, 312, 82], head: [326, 88, 32, 13], drvX: 256, drvY: 68, paxX: 158,
      body: 'M 38,151 C 32,140 32,108 36,78 L 42,34 C 46,27 64,26 84,26 L 270,26 L 320,80 L 358,89 C 366,96 366,134 360,153' + arch400(298, 136, 31.2, 153) + arch400(100, 136, 31.2, 153) + ' L 38,151 Z',
      glass: 'M 48,82 L 52,33 L 266,33 L 312,80 Z',
      pillars: [[146, 33, 8.5, 49, 0]],
      back: function (o, w) {
        o.push(ST.p('M 38,28 L 62,26 L 60,33 L 40,33 Z', geserHex(w, 15), 'rgba(148,163,184,0.45)', 0.7));
      },
      detail: function (o, w) {
        /* Smoked Dark Shark-Fin Pillar + Dark-Chrome Z-Trim */
        o.push(ST.p('M 214,83 L 230,31 L 241,31 L 225,83 Z', '#18181b', '#94a3b8', 1.2));
        o.push(ST.p('M 50,82 L 214,82 L 230,33 L 266,33', 'none', '#cbd5e1', 2.0));
        /* Horizontal Wide Dark-Chrome Vellfire Aero Grille Bars */
        o.push(ST.p('M 350,101 L 367,102 L 366,148 L 350,148 Z', '#111827', '#64748b', 0.9));
        for (var i = 0; i < 6; i++) o.push(ST.l(351, 105 + i * 7.2, 366, 105.5 + i * 7.2, '#cbd5e1', 1.8));
        /* ICONIC VELLFIRE SPLIT TWO-TIER HEADLIGHTS (Upper & Lower Beams!) */
        o.push(ST.p('M 326,88 L 356,90 L 354,103 L 326,101 Z', '#0f172a', '#64748b', 0.8));
        o.push(ST.l(326, 95, 356, 96, geserHex(w, 10), 2.8));
        o.push(ST.l(329, 91.5, 353, 93, '#f0f9ff', 2.0));
        o.push(ST.l(330, 99, 352, 100, '#bae6fd', 1.8));
        /* Sliding door track, seams, chrome handles & sporty aero chrome skirt */
        o.push(ST.l(58, 89, 152, 89, 'rgba(255,255,255,0.22)', 1.2));
        stSeam(o, 150, 83, 148, 147);
        stSeam(o, 218, 83, 218, 148);
        stSeam(o, 282, 83, 280, 147);
        stHandle(o, 198, 94, 'bar', '#cbd5e1');
        stHandle(o, 234, 94, 'bar', '#cbd5e1');
        o.push(ST.l(134, 148, 264, 148, '#cbd5e1', 3.0));
        o.push(ST.p('M 36,75 L 58,77 L 56,94 L 35,92 Z', '#7f1d1d', '#94a3b8', 0.8));
        o.push(ST.l(38, 81, 55, 82.5, '#f87171', 2.0));
        o.push(ST.l(38, 88, 54, 89.5, '#e2e8f0', 1.6));
        stMirror(o, 274, 72, w, 'lux');
      }
    },
    /* 26. Lexus LM 350h Executive VIP — proporsi 2.55:1, pilar hitam mengambang + gelombang krom Arrowhead + Spindle nose */
    lexuslm: {
      wb: 100, wf: 298, wy: 136, wr: 28, ra: 31.2, yB: 153, y0: 26, shY: 98, rimS: 'vip_chrome', chromeWin: true, interior: 'mpv',
      gBox: [46, 33, 314, 82], head: [328, 89, 34, 9], drvX: 256, drvY: 68, paxX: 156,
      body: 'M 36,151 C 32,140 32,108 36,78 L 42,34 C 46,27 64,26 84,26 L 272,26 L 322,80 L 360,89 C 367,96 367,134 360,153' + arch400(298, 136, 31.2, 153) + arch400(100, 136, 31.2, 153) + ' L 36,151 Z',
      glass: 'M 46,82 L 50,31 L 270,31 L 314,80 Z',
      pillars: [[218, 31, 8, 51, 0], [142, 31, 7.5, 51, 0]],
      back: function (o, w) {
        o.push(ST.p('M 38,28 L 62,26 L 60,33 L 40,33 Z', geserHex(w, 12), 'rgba(15,23,42,0.5)', 0.7));
      },
      detail: function (o, w) {
        /* ICONIC LEXUS LM CHROME ARROWHEAD BOOMERANG TRIM */
        o.push(ST.p('M 46,82 L 198,82 C 216,82 228,52 244,32 L 270,32', 'none', '#f8fafc', 3.0));
        o.push(ST.p('M 226,82 L 314,81', 'none', '#cbd5e1', 1.8));
        /* Massive Seamless Lexus Spindle Nose Grille */
        o.push(ST.p('M 348,97 L 367,98 L 366,150 L 346,150 Z', ST.lg(346, 0, 367, 0, [[0, '#334155'], [0.5, '#cbd5e1'], [1, '#475569']]), '#e2e8f0', 1.0));
        for (var i = 0; i < 7; i++) o.push(ST.l(349, 102 + i * 6.8, 366, 102.5 + i * 6.8, '#64748b', 1.1));
        /* Razor-Sharp Lexus Checkmark DRL Headlight & Full-Width Rear Blade */
        o.push(ST.p('M 328,89 L 358,91 L 356,98 L 328,97 Z', '#0f172a', '#cbd5e1', 0.7));
        o.push(ST.p('M 330,93 L 355,94.5 L 348,96.5', 'none', '#f0f9ff', 2.0));
        o.push(ST.l(36, 83, 62, 83, '#ef4444', 3.8));
        o.push(ST.l(38, 83, 60, 83, '#fee2e2', 1.4));
        stSeam(o, 150, 83, 148, 147);
        stSeam(o, 218, 83, 218, 148);
        stSeam(o, 282, 83, 280, 147);
        stHandle(o, 198, 94, 'bar', '#e2e8f0');
        stHandle(o, 234, 94, 'bar', '#e2e8f0');
        o.push(ST.l(134, 148, 264, 148, '#e2e8f0', 2.4));
        stMirror(o, 276, 72, w, 'lux');
      }
    }
  };

  function rakitSultanStudio(sp, w, pt, isCanvas) {
    var cfg = SULTAN_STUDIO[sp.sultanId];
    if (!cfg) return null;
    var o = [];
    var wb = cfg.wb, wf = cfg.wf, wy = cfg.wy, wr = cfg.wr, ra = cfg.ra, yB = cfg.yB, yG = wy + wr;
    /* 1. Multi-layer studio ground shadow (hanya penuh di SVG; Canvas punya bayangan jalan sendiri + kontak ban) */
    if (!isCanvas) {
      o.push(ST.e(200, yG + 2, 186, 10, 0, ST.rg(200, yG + 2, 186, [[0, 'rgba(2,6,23,0.78)'], [0.65, 'rgba(2,6,23,0.38)'], [1, 'rgba(2,6,23,0)']])));
      o.push(ST.e(200, yG, 158, 4.5, 0, 'rgba(2,6,23,0.72)'));
    }
    o.push(ST.e(wb, yG, wr * 1.12, 3.4, 0, 'rgba(2,6,23,0.88)'));
    o.push(ST.e(wf, yG, wr * 1.12, 3.4, 0, 'rgba(2,6,23,0.88)'));
    /* 2. Elemen belakang bodi (sayap GT / ban serep G63 / roof rail / spoiler) */
    if (cfg.back) cfg.back(o, w, ST);
    /* 3. Rongga spakbor gelap tepat di dalam arch cutout (ZERO bleed keluar fender!) */
    o.push(ST.p(well400(wb, wy, ra, yB), '#050608'));
    o.push(ST.p(well400(wf, wy, ra, yB), '#050608'));
    /* 4. Bodi utama dengan cat clearcoat metalik multi-plane 3D */
    o.push(ST.p(cfg.body, ST.lg(0, cfg.y0, 0, yB, [[0, geserHex(w, 68)], [0.26, geserHex(w, 22)], [0.52, w], [0.78, geserHex(w, -24)], [1, geserHex(w, -60)]])));
    var clipBody = [];
    if (cfg.roof) {
      if (cfg.roofPoly) clipBody.push(ST.p(cfg.roofPoly, cfg.roof));
      else clipBody.push(ST.r(0, 0, 400, cfg.roofY || 62, 0, cfg.roof));
    }
    /* Kilap langit atap & kap + band refleksi cakrawala bahu halus + bayangan tumblehome bawah */
    clipBody.push(ST.r(0, cfg.y0, 400, 42, 0, ST.lg(0, cfg.y0, 0, cfg.y0 + 42, [[0, 'rgba(255,255,255,0.42)'], [0.45, 'rgba(255,255,255,0.08)'], [1, 'rgba(255,255,255,0)']])));
    clipBody.push(ST.r(0, cfg.shY - 12, 400, 26, 0, ST.lg(0, cfg.shY - 12, 0, cfg.shY + 14, [[0, 'rgba(255,255,255,0)'], [0.45, 'rgba(255,255,255,0.22)'], [0.75, 'rgba(255,255,255,0.05)'], [1, 'rgba(0,0,0,0.12)']])));
    clipBody.push(ST.r(0, yB - 28, 400, 30, 0, ST.lg(0, yB - 28, 0, yB + 2, [[0, 'rgba(0,0,0,0)'], [0.55, 'rgba(0,0,0,0.20)'], [0.78, 'rgba(255,255,255,0.08)'], [1, 'rgba(0,0,0,0.46)']])));
    /* Volume fender 3D & bevel highlight lengkung spakbor strictly inside body */
    [wb, wf].forEach(function (wx) {
      clipBody.push(ST.c(wx, wy - 14, 42, ST.rg(wx, wy - 28, 40, [[0, 'rgba(255,255,255,0.24)'], [1, 'rgba(255,255,255,0)']])));
      clipBody.push(ST.p(archLip400(wx, wy, ra, yB), 'none', 'rgba(255,255,255,0.40)', 1.5));
    });
    o.push(ST.g(cfg.body, clipBody));
    o.push(ST.p(cfg.body, 'none', 'rgba(9,13,22,0.78)', 1.15));
    /* 5. Kaca kabin (DLO) + interior kursi & dasbor + refleksi studio + pilar miring */
    var gb = cfg.gBox;
    o.push(ST.p(cfg.glass, ST.lg(gb[0] + 20, gb[1], gb[0] + 70, gb[3], [[0, '#52647d'], [0.35, '#111827'], [0.78, '#030712'], [1, '#1e293b']])));
    var gOps = [];
    stInterior(gOps, gb, cfg.interior || 'exec', cfg.caliper || 'rgba(148,163,184,0.4)');
    /* Pantulan kaca diagonal lembut */
    var gxM = (gb[0] + gb[2]) * 0.52;
    gOps.push(ST.p('M ' + n1s(gxM - 8) + ',' + (gb[1] - 4) + ' L ' + n1s(gxM + 16) + ',' + (gb[1] - 4) + ' L ' + n1s(gxM - 16) + ',' + (gb[3] + 6) + ' L ' + n1s(gxM - 40) + ',' + (gb[3] + 6) + ' Z', 'rgba(255,255,255,0.18)'));
    gOps.push(ST.p('M ' + n1s(gxM + 24) + ',' + (gb[1] - 4) + ' L ' + n1s(gxM + 32) + ',' + (gb[1] - 4) + ' L ' + n1s(gxM) + ',' + (gb[3] + 6) + ' L ' + n1s(gxM - 8) + ',' + (gb[3] + 6) + ' Z', 'rgba(255,255,255,0.11)'));
    gOps.push(ST.r(gb[0], gb[1], gb[2] - gb[0], 3.5, 0, 'rgba(186,230,253,0.22)'));
    if (cfg.pillars) {
      cfg.pillars.forEach(function (pl) {
        var sl = pl[4] || 0;
        gOps.push(ST.p('M ' + pl[0] + ',' + (pl[1] + pl[3]) + ' L ' + (pl[0] + sl) + ',' + pl[1] + ' L ' + (pl[0] + pl[2] + sl) + ',' + pl[1] + ' L ' + (pl[0] + pl[2]) + ',' + (pl[1] + pl[3]) + ' Z', '#090b0f'));
      });
    }
    o.push(ST.g(cfg.glass, gOps));
    o.push(ST.p(cfg.glass, 'none', cfg.chromeWin ? '#cbd5e1' : '#090b0f', cfg.chromeWin ? 2.1 : 1.5));
    /* 6. Detail eksterior otentik khas tiap merek */
    if (cfg.detail) cfg.detail(o, w, ST);
    /* 7. Roda profil tipis & velg 3D OEM asli (untuk SVG preview; di Canvas digambar terpisah setelah supir) */
    if (!isCanvas) {
      o = o.concat(rodaStudioOps(wb, wy, wr, 0, cfg.rimS, cfg.caliper));
      o = o.concat(rodaStudioOps(wf, wy, wr, 0, cfg.rimS, cfg.caliper));
    }
    return o;
  }

  var _halus = {};
  var _sultanPathCache = {};
  function ambilSpek(id, bentuk) {
    var bid = String(id || '').replace(/-bekas$/, '');
    var s = SPEK[bid];
    if (!s) {
      var aDef = bentuk === 'pikap' ? 'granmax' : bentuk === 'hatch' ? 'brio' : bentuk === 'sport' ? 'gr86' : bentuk === 'sedan' ? 'sedan_exec' : bentuk === 'van' ? 'luxvan' : bentuk === 'suv' ? 'lsuv' : 'avanza_mpv';
      s = { a: aDef, w: '#cbd5e1' };
    }
    var base = ARCH[s.a] || ARCH.avanza_mpv;
    var out = {};
    Object.keys(base).forEach(function (k) { out[k] = base[k]; });
    Object.keys(s).forEach(function (k) { if (s[k] !== undefined) out[k] = s[k]; });
    if (SULTAN_STUDIO[bid]) {
      var spPro = SULTAN_STUDIO[bid];
      if (!_sultanPathCache[bid]) {
        _sultanPathCache[bid] = { b: scalePath05(spPro.body), g: scalePath05(spPro.glass) };
      }
      out.body = _sultanPathCache[bid].b;
      out.glass = _sultanPathCache[bid].g;
      out.wb = spPro.wb * 0.5;
      out.wf = spPro.wf * 0.5;
      out.wy = spPro.wy * 0.5;
      out.wr = spPro.wr * 0.5;
      out.head = [spPro.head[0] * 0.5, spPro.head[1] * 0.5, spPro.head[2] * 0.5, spPro.head[3] * 0.5];
      out.drvX = spPro.drvX * 0.5;
      out.drvY = spPro.drvY * 0.5;
      out.paxX = (spPro.paxX || 0) * 0.5;
      out.ev = !!spPro.ev;
      out.roof = spPro.roof || null;
      out.sultanId = bid;
      out.sultanV2 = true;
      out.bid = bid;
      return out;
    }
    out.bid = bid;
    if (POLES && !out.premium && out.body) {
      var kH = out.a + '|' + bid;
      if (!_halus[kH]) _halus[kH] = { b: haluskanPath(out.body, out.boxTruk ? 2 : 4), g: out.glass ? haluskanPath(out.glass, 2.2) : out.glass };
      out.body = _halus[kH].b; out.glass = _halus[kH].g;
    }
    if (out.premium) { out.headStyle = 'premium'; out.tailStyle = 'premium'; if (out.roofRail) { out._rail = true; delete out.roofRail; } delete out.drlBar; delete out.cPillarAccent; }
    return out;
  }


  /* ---------- P137: Ciri khas per model (lampu, lampu belakang, cladding, fender flare, krom samping) ---------- */
  function ciriLampu(sp) {
    var o = [], INK = '#3b2826', hs = sp.headStyle, ts = sp.tailStyle, h = sp.head || (sp.drlBar && [sp.drlBar[0], sp.drlBar[1] - 1, sp.drlBar[2], Math.max(5, sp.drlBar[3] + 2)]), t = sp.tail;
    if (h && hs) {
      var hx = h[0], hy = h[1], hw = h[2], hh = h[3];
      if (hs === 'sipit') {
        o.push({ k: 'p', d: 'M ' + hx + ',' + (hy + hh * 0.35) + ' L ' + (hx + hw) + ',' + (hy - 0.5) + ' L ' + (hx + hw + 1.5) + ',' + (hy + hh * 0.55) + ' L ' + (hx + 1) + ',' + (hy + hh) + ' Z', f: '#e0f2fe', s: INK, w: 0.8 });
        o.push({ k: 'p', d: 'M ' + (hx + 2) + ',' + (hy + hh * 0.55) + ' L ' + (hx + hw) + ',' + (hy + hh * 0.2), f: 'none', s: '#38bdf8', w: 1 });
      } else if (hs === 'bulat') {
        var r = Math.max(hw, hh) / 2 + 1.4;
        o.push({ k: 'c', x: hx + hw - r + 1, y: hy + hh / 2, r: r, f: '#fff7d6', s: INK, w: 0.9 });
        o.push({ k: 'c', x: hx + hw - r + 1, y: hy + hh / 2, r: r * 0.45, f: '#fde68a', s: 'none', w: 0 });
      } else if (hs === 'piksel') {
        for (var i = 0; i < 4; i++) o.push({ k: 'r', x: hx + i * (hw / 4), y: hy + 0.5, w: hw / 4 - 1, h: hh - 1, f: '#e0f2fe', s: INK, sw: 0.5 });
      } else if (hs === 'tegak') {
        o.push({ k: 'p', d: 'M ' + hx + ',' + (hy - 1) + ' L ' + (hx + hw) + ',' + (hy - 3) + ' L ' + (hx + hw + 1) + ',' + (hy + hh) + ' L ' + hx + ',' + (hy + hh + 1) + ' Z', f: '#e0f2fe', s: INK, w: 0.8 });
      }
    }
    if (t && ts) {
      var tx = t[0], ty = t[1], tw = t[2], th = t[3];
      if (ts === 'strip') {
        o.push({ k: 'r', x: tx - 1, y: ty + th * 0.1, w: tw + 4, h: Math.max(2.4, th * 0.42), f: '#dc2626', s: INK, sw: 0.6 });
      } else if (ts === 'vert') {
        o.push({ k: 'r', x: tx - 1, y: ty - 3, w: Math.max(3.4, tw * 0.6), h: th + 8, f: '#dc2626', s: INK, sw: 0.6 });
      } else if (ts === 'bulat') {
        o.push({ k: 'c', x: tx + 3, y: ty + th * 0.5, r: 2.6, f: '#dc2626', s: INK, w: 0.6 });
        o.push({ k: 'c', x: tx + 8, y: ty + th * 0.5, r: 2.2, f: '#ef4444', s: INK, w: 0.6 });
      } else if (ts === 'boomerang') {
        o.push({ k: 'p', d: 'M ' + (tx - 1) + ',' + (ty - 4) + ' L ' + (tx + 3) + ',' + (ty - 4) + ' L ' + (tx + 3) + ',' + (ty + th - 2) + ' L ' + (tx + 9) + ',' + (ty + th - 2) + ' L ' + (tx + 9) + ',' + (ty + th + 1) + ' L ' + (tx - 1) + ',' + (ty + th + 1) + ' Z', f: '#dc2626', s: INK, w: 0.6 });
      }
    }
    return o;
  }
  function cirBodi(sp) {
    var o = [];
    if (sp.cladding) o.push({ k: 'clad', y: sp.wy - 2 });
    if (sp.flare) { o.push({ k: 'flare', x: sp.wb }); o.push({ k: 'flare', x: sp.wf }); }
    return o;
  }
  function lukisCiriCanvas(cx, list) {
    list.forEach(function (s) {
      if (s.k === 'p') { parsePathKeCanvas(cx, s.d); if (s.f !== 'none') { cx.fillStyle = s.f; cx.fill(); } cx.strokeStyle = s.s; cx.lineWidth = s.w; cx.stroke(); }
      else if (s.k === 'c') { cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, Math.PI * 2); cx.fillStyle = s.f; cx.fill(); if (s.w) { cx.strokeStyle = s.s; cx.lineWidth = s.w; cx.stroke(); } }
      else if (s.k === 'r') { cx.fillStyle = s.f; cx.fillRect(s.x, s.y, s.w, s.h); cx.strokeStyle = s.s; cx.lineWidth = s.sw; cx.strokeRect(s.x, s.y, s.w, s.h); }
    });
  }
  function lukisCiriSvg(list) {
    var h = '';
    list.forEach(function (s) {
      if (s.k === 'p') h += '<path d="' + s.d + '" fill="' + s.f + '" stroke="' + s.s + '" stroke-width="' + s.w + '" stroke-linejoin="round"/>';
      else if (s.k === 'c') h += '<circle cx="' + s.x + '" cy="' + s.y + '" r="' + s.r + '" fill="' + s.f + '"' + (s.w ? ' stroke="' + s.s + '" stroke-width="' + s.w + '"' : '') + '/>';
      else if (s.k === 'r') h += '<rect x="' + s.x + '" y="' + s.y + '" width="' + s.w + '" height="' + s.h + '" fill="' + s.f + '" stroke="' + s.s + '" stroke-width="' + s.sw + '"/>';
    });
    return h;
  }

  /* P201: boks aluminium truk: rusuk vertikal, pintu belakang, strip perusahaan, sasis hitam */
  function lukisBoksTruk(cx, sp) {
    var b = sp.boxTruk, x = b[0], y = b[1], w = b[2], h = b[3];
    if (sp.chassis) { cx.fillStyle = '#111827'; cx.fillRect(sp.chassis[0], sp.chassis[1], sp.chassis[2], sp.chassis[3]); }
    var gb = cx.createLinearGradient(0, y, 0, y + h);
    gb.addColorStop(0, '#f8fafc'); gb.addColorStop(0.45, '#e2e8f0'); gb.addColorStop(1, '#94a3b8');
    cx.fillStyle = gb; cx.fillRect(x, y, w, h);
    cx.strokeStyle = 'rgba(71,85,105,0.45)'; cx.lineWidth = 0.8;
    for (var rx = x + 9; rx < x + w - 2; rx += 9) { cx.beginPath(); cx.moveTo(rx, y + 2); cx.lineTo(rx, y + h - 2); cx.stroke(); }
    cx.fillStyle = sp.boxStrip || '#b91c1c'; cx.fillRect(x + 4, y + h * 0.42, w - 8, 9);
    cx.fillStyle = '#facc15'; cx.fillRect(x + 4, y + h * 0.42 + 9, w - 8, 2);
    cx.fillStyle = '#ffffff'; cx.font = '700 7.5px system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    cx.fillText(sp.boxLabel || 'DISTRIBUSI', x + w / 2, y + h * 0.42 + 4.8);
    cx.textAlign = 'left'; cx.textBaseline = 'alphabetic';
    cx.strokeStyle = '#334155'; cx.lineWidth = 1.2; cx.strokeRect(x, y, w, h);
    cx.fillStyle = '#475569'; cx.fillRect(x, y + h - 3, w, 3);
  }
  /* ---------- P179: LAPISAN REALISME BERSAMA (SVG + CANVAS) ---------- */
  function bboxD(d) {
    var n = String(d).match(/-?\d*\.?\d+/g) || [], x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (var i = 0; i + 1 < n.length; i += 2) { var x = +n[i], y = +n[i + 1]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    return { x0: x0, y0: y0, x1: x1, y1: y1, w: x1 - x0, h: y1 - y0 };
  }
  /* garis pintu (panel gap) mengikuti posisi kaca kabin; tidak memotong lengkung roda */
  function garisPintu(sp) {
    var g = bboxD(sp.glass), b = bboxD(sp.body), yA = g.y1 + 1.5, out = [];
    var xs = sp.bedWall ? [g.x0 + 2, g.x1 - 3] : (g.w < 62 ? [g.x0 + g.w * 0.48, g.x1 - 3] : [g.x0 + g.w * 0.2, g.x0 + g.w * 0.56, g.x1 - 4]);
    xs.forEach(function (x) {
      var yB = b.y1 - 9;
      [sp.wb, sp.wf].forEach(function (wx) { if (Math.abs(x - wx) < sp.wr + 5) yB = Math.min(yB, sp.wy - Math.sqrt(Math.max(0, Math.pow(sp.wr + 5, 2) - Math.pow(x - wx, 2))) - 1); });
      if (yB - yA > 5) out.push([x, yA, yB]);
    });
    return { garis: out, belt: g.y1, atap: b.y0, kaca: g, bodi: b };
  }
  /* geometri velg: semua bentuk dalam koordinat lokal (0,0) radius r, sudut a */
  function profilVelg(jenis) {
    switch (jenis) {
      case 'steel': return { n: 0, lip: ['#e5e7eb', '#9ca3af', '#6b7280'], face: '#a3aab5' };
      case 'retro': return { n: 0, lip: ['#ffffff', '#e5e7eb', '#9ca3af'], face: '#f1f5f9', ww: true };
      case 'offroad': return { n: 6, w0: 0.30, w1: 0.20, spk: ['#4b5563', '#1f2937'], lip: ['#9ca3af', '#4b5563', '#1f2937'], face: '#111827' };
      case 'alloy10': return { n: 10, w0: 0.12, w1: 0.07, spk: ['#f1f5f9', '#94a3b8'], lip: ['#f8fafc', '#cbd5e1', '#64748b'], face: '#1f2937' };
      case 'sport': return { n: 5, w0: 0.26, w1: 0.10, spk: ['#4b5563', '#111827'], lip: ['#e5e7eb', '#94a3b8', '#334155'], face: '#0b0f17', split: true };
      case 'aero': return { n: 5, w0: 0.42, w1: 0.34, spk: ['#e2e8f0', '#94a3b8'], lip: ['#f1f5f9', '#cbd5e1', '#64748b'], face: '#1e293b', aero: true };
      case 'turbine': return { n: 12, w0: 0.11, w1: 0.05, spk: ['#e2e8f0', '#64748b'], lip: ['#f1f5f9', '#cbd5e1', '#475569'], face: '#111827', twist: 0.35 };
      default: return { n: 5, w0: 0.24, w1: 0.13, spk: ['#f1f5f9', '#9ca3af'], lip: ['#f8fafc', '#cbd5e1', '#64748b'], face: '#1f2937' };
    }
  }
  function titikJari(r, a, pv) {
    var ri = r * 0.2, ro = r * 0.66, tw = pv.twist || 0;
    return [
      [Math.cos(a - pv.w0 * 0.5) * ri, Math.sin(a - pv.w0 * 0.5) * ri],
      [Math.cos(a + tw - pv.w1 * 0.5 - 0.02) * ro, Math.sin(a + tw - pv.w1 * 0.5 - 0.02) * ro],
      [Math.cos(a + tw + pv.w1 * 0.5 + 0.02) * ro, Math.sin(a + tw + pv.w1 * 0.5 + 0.02) * ro],
      [Math.cos(a + pv.w0 * 0.5) * ri, Math.sin(a + pv.w0 * 0.5) * ri]
    ];
  }
  /* ---------- 3. SVG PREVIEW (DEALER MOBIL, AGEN BEKAS, GARASI) — 100% IDENTIK DENGAN JALAN ---------- */
  function svgRoda(cxp, cyp, r, jenis, caliper) {
    var pv = profilVelg(jenis), f = function (v) { return (+v).toFixed(2); };
    var uid = 'rd' + Math.round(cxp) + '_' + Math.round(cyp) + '_' + (jenis || 'x');
    var h = '<defs>' +
      '<radialGradient id="' + uid + 't" cx="0.42" cy="0.36" r="0.7"><stop offset="0%" stop-color="#3a3f47"/><stop offset="70%" stop-color="#16191e"/><stop offset="100%" stop-color="#07080a"/></radialGradient>' +
      '<linearGradient id="' + uid + 'l" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0%" stop-color="' + pv.lip[0] + '"/><stop offset="50%" stop-color="' + pv.lip[1] + '"/><stop offset="100%" stop-color="' + pv.lip[2] + '"/></linearGradient>' +
      (pv.spk ? '<linearGradient id="' + uid + 's" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0%" stop-color="' + pv.spk[0] + '"/><stop offset="100%" stop-color="' + pv.spk[1] + '"/></linearGradient>' : '') +
      '</defs>';
    /* ban + dinding samping + tapak */
    h += '<circle cx="' + cxp + '" cy="' + cyp + '" r="' + f(r + 1.6) + '" fill="#1b0f0d"/>';
    h += '<circle cx="' + cxp + '" cy="' + cyp + '" r="' + f(r) + '" fill="url(#' + uid + 't)"/>';
    h += '<circle cx="' + cxp + '" cy="' + cyp + '" r="' + f(r * 0.86) + '" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="' + f(r * 0.08) + '"/>';
    h += '<path d="M ' + f(cxp - r * 0.78) + ',' + f(cyp - r * 0.42) + ' A ' + f(r * 0.89) + ',' + f(r * 0.89) + ' 0 0 1 ' + f(cxp + r * 0.1) + ',' + f(cyp - r * 0.89) + '" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="0.9" stroke-linecap="round"/>';
    if (pv.ww) h += '<circle cx="' + cxp + '" cy="' + cyp + '" r="' + f(r * 0.8) + '" fill="none" stroke="#f8fafc" stroke-width="' + f(r * 0.1) + '"/>';
    /* bibir velg */
    h += '<circle cx="' + cxp + '" cy="' + cyp + '" r="' + f(r * 0.7) + '" fill="url(#' + uid + 'l)"/>';
    h += '<circle cx="' + cxp + '" cy="' + cyp + '" r="' + f(r * 0.64) + '" fill="' + pv.face + '"/>';
    if (pv.n) {
      /* cakram rem berlubang ventilasi + kaliper terpahat */
      h += '<circle cx="' + cxp + '" cy="' + cyp + '" r="' + f(r * 0.52) + '" fill="#6b7280"/><circle cx="' + cxp + '" cy="' + cyp + '" r="' + f(r * 0.44) + '" fill="none" stroke="#4b5563" stroke-width="0.8"/><circle cx="' + cxp + '" cy="' + cyp + '" r="' + f(r * 0.28) + '" fill="#374151"/>';
      for (var dh = 0; dh < 8; dh++) { var adh = dh * Math.PI / 4; h += '<circle cx="' + f(cxp + Math.cos(adh) * r * 0.37) + '" cy="' + f(cyp + Math.sin(adh) * r * 0.37) + '" r="' + f(Math.max(0.35, r * 0.032)) + '" fill="#1f2937"/>'; }
      if (caliper) h += '<rect x="' + f(cxp + r * 0.20) + '" y="' + f(cyp - r * 0.50) + '" width="' + f(r * 0.26) + '" height="' + f(r * 0.42) + '" rx="1.4" fill="' + caliper + '" stroke="#111827" stroke-width="0.4"/><circle cx="' + f(cxp + r * 0.33) + '" cy="' + f(cyp - r * 0.36) + '" r="' + f(r * 0.05) + '" fill="#e5e7eb"/><circle cx="' + f(cxp + r * 0.33) + '" cy="' + f(cyp - r * 0.20) + '" r="' + f(r * 0.05) + '" fill="#e5e7eb"/>';
      var d = '';
      for (var j = 0; j < pv.n; j++) {
        var pt = titikJari(r, -Math.PI / 2 + j * Math.PI * 2 / pv.n, pv);
        d += 'M' + f(cxp + pt[0][0]) + ',' + f(cyp + pt[0][1]) + ' L' + f(cxp + pt[1][0]) + ',' + f(cyp + pt[1][1]) + ' L' + f(cxp + pt[2][0]) + ',' + f(cyp + pt[2][1]) + ' L' + f(cxp + pt[3][0]) + ',' + f(cyp + pt[3][1]) + ' Z ';
      }
      h += '<path d="' + d + '" fill="url(#' + uid + 's)" stroke="rgba(15,23,42,0.55)" stroke-width="0.45" stroke-linejoin="round"/>';
      if (pv.split) for (var k = 0; k < pv.n; k++) { var aa = -Math.PI / 2 + k * Math.PI * 2 / pv.n; h += '<line x1="' + f(cxp + Math.cos(aa) * r * 0.22) + '" y1="' + f(cyp + Math.sin(aa) * r * 0.22) + '" x2="' + f(cxp + Math.cos(aa) * r * 0.62) + '" y2="' + f(cyp + Math.sin(aa) * r * 0.62) + '" stroke="#cbd5e1" stroke-width="0.6"/>'; }
    } else {
      /* velg kaleng: lubang angin oval */
      for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3 + 0.3; h += '<ellipse cx="' + f(cxp + Math.cos(a) * r * 0.42) + '" cy="' + f(cyp + Math.sin(a) * r * 0.42) + '" rx="' + f(r * 0.11) + '" ry="' + f(r * 0.07) + '" transform="rotate(' + f(a * 57.3) + ' ' + f(cxp + Math.cos(a) * r * 0.42) + ' ' + f(cyp + Math.sin(a) * r * 0.42) + ')" fill="#3f4650"/>'; }
    }
    /* tutup tengah + baut roda + pentil ban */
    h += '<circle cx="' + cxp + '" cy="' + cyp + '" r="' + f(r * 0.21) + '" fill="url(#' + uid + 'l)" stroke="rgba(15,23,42,0.5)" stroke-width="0.5"/>';
    h += '<circle cx="' + f(cxp - r * 0.56) + '" cy="' + f(cyp + r * 0.22) + '" r="' + f(Math.max(0.45, r * 0.035)) + '" fill="#cbd5e1"/>';
    for (var b = 0; b < 5; b++) { var ab = b * Math.PI * 0.4 - Math.PI / 2; h += '<circle cx="' + f(cxp + Math.cos(ab) * r * 0.13) + '" cy="' + f(cyp + Math.sin(ab) * r * 0.13) + '" r="' + f(Math.max(0.45, r * 0.03)) + '" fill="#374151"/>'; }
    h += '<circle cx="' + cxp + '" cy="' + cyp + '" r="' + f(r * 0.07) + '" fill="#1f2937"/>';
    return h;
  }

  /* ---------- P513: SPRITE 3D FOTOREALISTIS WEBP TRANSPARAN (DEALER, GARASI & CANVAS JALAN 100% IDENTIK) ---------- */
  var SPRITE_MOBIL = {
    aventadorsvj: { src: 'img/mobil/aventadorsvj.webp?v=1', dx: 6, dy: 34.1, dw: 188, dh: 48.7, wb: 42.7, wf: 155.5, wy: 68.9, wr: 13.9, head: [176, 58, 15, 6] },
    phantom19:    { src: 'img/mobil/phantom19.webp?v=1',    dx: 3, dy: 26.3, dw: 194, dh: 56.5, wb: 44.1, wf: 169.8, wy: 68.4, wr: 14.4, head: [181, 52, 15, 6] },
    alphard:      { src: 'img/mobil/alphard.webp?v=1',      dx: 10, dy: 10.8, dw: 180, dh: 72.0, wb: 47.8, wf: 155.8, wy: 69.0, wr: 13.8, head: [173, 46, 15, 7] }
  };
  var _sprImgCache = {};
  function ambilSpriteMobilImg(id) {
    var m = SPRITE_MOBIL[id];
    if (!m || typeof Image === 'undefined') return null;
    if (!_sprImgCache[id]) {
      var im = new Image();
      im.src = m.src;
      _sprImgCache[id] = im;
    }
    return _sprImgCache[id];
  }
  function gambarPutarRodaSprite(cx, x, y, r, pt) {
    cx.save();
    cx.beginPath(); cx.arc(x, y, r * 0.72, 0, Math.PI * 2); cx.clip();
    for (var i = 0; i < 6; i++) {
      var a = pt + i * Math.PI / 3;
      cx.strokeStyle = (i % 2 === 0) ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.26)';
      cx.lineWidth = r * 0.22;
      cx.beginPath();
      cx.moveTo(x + Math.cos(a) * r * 0.14, y + Math.sin(a) * r * 0.14);
      cx.lineTo(x + Math.cos(a) * r * 0.70, y + Math.sin(a) * r * 0.70);
      cx.stroke();
    }
    cx.restore();
  }

  function htmlPreview(id, bentuk, warnaKustom) {
    var sp = ambilSpek(id, bentuk);
    var sprM = SPRITE_MOBIL[sp.bid];
    if (sprM) {
      return '<div style="height:68px;display:flex;align-items:center;justify-content:center;margin:2px auto 4px;padding:0 4px">' +
        '<img src="' + sprM.src + '" alt="' + sp.bid + '" style="max-height:64px;max-width:100%;width:auto;object-fit:contain;display:block;filter:drop-shadow(0 5px 5px rgba(0,0,0,0.62))"/>' +
        '</div>';
    }
    var w = warnaKustom || sp.w || '#cbd5e1';
    var wHi = geserHex(w, 52), wMid = geserHex(w, 12), wShade = geserHex(w, -18), wLo = geserHex(w, -54);
    var uid = 'mb_' + sp.bid + '_' + String(w).replace('#', '');
    var h = '<svg viewBox="0 0 200 90" width="100%" height="64" style="display:block;margin:2px auto 4px">';
    h += '<defs>' +
      '<linearGradient id="' + uid + '_b" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="' + wHi + '"/><stop offset="30%" stop-color="' + wMid + '"/>' +
        '<stop offset="56%" stop-color="' + w + '"/><stop offset="78%" stop-color="' + wShade + '"/><stop offset="100%" stop-color="' + wLo + '"/>' +
      '</linearGradient>' +
      '<linearGradient id="' + uid + '_g" x1="0" y1="0" x2="0.35" y2="1">' +
        '<stop offset="0%" stop-color="#475569"/><stop offset="35%" stop-color="#0f172a"/><stop offset="75%" stop-color="#020617"/><stop offset="100%" stop-color="#1e293b"/>' +
      '</linearGradient>' +
      '<linearGradient id="' + uid + '_sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity="0.38"/></linearGradient>' +
      '<linearGradient id="' + uid + '_hi" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff" stop-opacity="0"/><stop offset="60%" stop-color="#fff" stop-opacity="0.42"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="' + uid + '_ao" cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stop-color="#0f172a" stop-opacity="0.52"/><stop offset="100%" stop-color="#0f172a" stop-opacity="0"/></radialGradient></defs>';
    h += '<ellipse cx="100" cy="' + (sp.wy + sp.wr) + '" rx="93" ry="5.5" fill="url(#' + uid + '_ao)"/>';
    var sprM = SPRITE_MOBIL[sp.bid];
    if (sprM) {
      var imSpr = ambilSpriteMobilImg(sp.bid);
      if (imSpr && imSpr.complete && imSpr.naturalWidth > 0) {
        cx.fillStyle = 'rgba(2,6,23,0.68)';
        cx.beginPath(); cx.ellipse(sprM.wb, 82.6, sprM.wr * 1.15, 2.6, 0, 0, Math.PI * 2); cx.fill();
        cx.beginPath(); cx.ellipse(sprM.wf, 82.6, sprM.wr * 1.15, 2.6, 0, 0, Math.PI * 2); cx.fill();
        cx.imageSmoothingEnabled = true;
        try { cx.imageSmoothingQuality = 'high'; } catch (e) {}
        cx.drawImage(imSpr, sprM.dx, sprM.dy, sprM.dw, sprM.dh);
        if (gerak) {
          gambarPutarRodaSprite(cx, sprM.wb, sprM.wy, sprM.wr, pt || 0);
          gambarPutarRodaSprite(cx, sprM.wf, sprM.wy, sprM.wr, pt || 0);
        }
        if (opt.mangkal && Math.floor((new Date().getTime()) / 550) % 2 === 0) {
          cx.fillStyle = 'rgba(250,204,21,0.88)';
          cx.beginPath(); cx.arc(sprM.head[0] + sprM.head[2] - 2, sprM.head[1] + 2, 2.6, 0, Math.PI * 2); cx.fill();
          cx.beginPath(); cx.arc(sprM.dx + 4, sprM.head[1] + 1, 2.4, 0, Math.PI * 2); cx.fill();
        }
        lukisLumpurMobilCanvas(cx, sp, pt, gerak, opt);
        if (lampuNyala) {
          var lxm = sprM.head[0] + sprM.head[2], lym = sprM.head[1] + sprM.head[3] * 0.5;
          var grLm = cx.createRadialGradient(lxm, lym, 0, lxm + 20, lym, 88);
          grLm.addColorStop(0, 'rgba(224,242,254,0.72)'); grLm.addColorStop(1, 'rgba(224,242,254,0)');
          cx.fillStyle = grLm;
          cx.beginPath(); cx.moveTo(lxm, lym - 8); cx.lineTo(lxm + 94, lym - 32); cx.lineTo(lxm + 94, lym + 32); cx.lineTo(lxm, lym + 10); cx.closePath(); cx.fill();
        }
        cx.restore();
        return true;
      }
    }

    if (sp.sultanV2) {
      var hS = '<svg viewBox="0 0 400 180" width="100%" height="68" style="display:block;margin:2px auto 4px">';
      var oS = rakitSultanStudio(sp, w, 0, false);
      if (oS) hS += stSvg(oS, uid + 's');
      return hS + '</svg>';
    }
    var gp = garisPintu(sp);
    h += '<ellipse cx="' + sp.wb + '" cy="' + (sp.wy + sp.wr) + '" rx="' + (sp.wr * 1.05).toFixed(1) + '" ry="2.2" fill="rgba(2,6,23,0.55)"/><ellipse cx="' + sp.wf + '" cy="' + (sp.wy + sp.wr) + '" rx="' + (sp.wr * 1.05).toFixed(1) + '" ry="2.2" fill="rgba(2,6,23,0.55)"/>';
    if (sp.spare) {
      h += '<rect x="' + sp.spare[0] + '" y="' + sp.spare[1] + '" width="' + sp.spare[2] + '" height="' + sp.spare[3] + '" rx="4" fill="#111827" stroke="#334155" stroke-width="0.8"/>';
      h += '<rect x="' + (sp.spare[0] + 2) + '" y="' + (sp.spare[1] + 4) + '" width="' + (sp.spare[2] - 4) + '" height="' + (sp.spare[3] - 8) + '" rx="2" fill="' + wShade + '"/>';
    }
    if (sp.rollbar) h += '<path d="' + sp.rollbar + '" fill="none" stroke="#1e293b" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>';
    if (sp.roofRail) h += '<rect x="' + sp.roofRail[0] + '" y="' + sp.roofRail[1] + '" width="' + sp.roofRail[2] + '" height="3" rx="1.5" fill="#334155"/>';
    if (sp.spoiler) h += '<rect x="' + sp.spoiler[0] + '" y="' + sp.spoiler[1] + '" width="' + sp.spoiler[2] + '" height="' + sp.spoiler[3] + '" rx="1.2" fill="#0f172a"/>';
    if (sp.sideTank) h += '<rect x="' + sp.sideTank[0] + '" y="' + sp.sideTank[1] + '" width="' + sp.sideTank[2] + '" height="' + sp.sideTank[3] + '" rx="2" fill="#1e293b"/>';
    var dbS = detailBawahMobil(sp); if (dbS) h += g.KK_MOTOR_DESAIN._ops.lukisSvg(dbS, uid + 'w');
    h += '<path d="' + sp.body + '" fill="url(#' + uid + '_b)" stroke="rgba(15,23,42,0.78)" stroke-width="0.95" stroke-linejoin="round"/>';
    if (sp.roof) {
      h += '<clipPath id="' + uid + '_c"><path d="' + sp.body + '"/></clipPath>';
      h += '<rect x="0" y="0" width="200" height="' + (sp.roofH || 23) + '" fill="' + sp.roof + '" clip-path="url(#' + uid + '_c)"/>';
    }
    if (sp.cPillarAccent) h += '<path d="M 28,37 L 36,20 L 42,20 L 34,37 Z" fill="' + sp.cPillarAccent + '" opacity="0.9"/>';
    /* P179: bayangan bawah bodi, kilau bahu (shoulder line), sapuan kilap diagonal */
    h += '<clipPath id="' + uid + '_o"><path d="' + sp.body + '"/></clipPath><g clip-path="url(#' + uid + '_o)">' +
      '<rect x="0" y="' + (sp.wy - 16) + '" width="200" height="30" fill="url(#' + uid + '_sh)"/>' +
      '<rect x="0" y="' + (gp.belt - 1) + '" width="200" height="7" fill="url(#' + uid + '_hi)"/>' +
      '<path d="M ' + (gp.kaca.x0 + 6) + ',0 L ' + (gp.kaca.x0 + 26) + ',0 L ' + (gp.kaca.x0 - 4) + ',90 L ' + (gp.kaca.x0 - 24) + ',90 Z" fill="rgba(255,255,255,0.07)"/>' +
      '<rect x="0" y="' + (gp.atap) + '" width="200" height="1.6" fill="rgba(255,255,255,0.35)"/></g>';
    gp.garis.forEach(function (gl) {
      h += '<line x1="' + gl[0].toFixed(1) + '" y1="' + gl[1].toFixed(1) + '" x2="' + (gl[0] + 0.6).toFixed(1) + '" y2="' + gl[2].toFixed(1) + '" stroke="rgba(15,23,42,0.42)" stroke-width="0.7"/>' +
        '<line x1="' + (gl[0] + 0.8).toFixed(1) + '" y1="' + gl[1].toFixed(1) + '" x2="' + (gl[0] + 1.4).toFixed(1) + '" y2="' + gl[2].toFixed(1) + '" stroke="rgba(255,255,255,0.22)" stroke-width="0.5"/>';
    });
    h += '<path d="' + sp.glass + '" fill="url(#' + uid + '_g)" stroke="' + (sp.chromeWin ? '#cbd5e1' : '#0f172a') + '" stroke-width="' + (sp.chromeWin ? '1.4' : '0.9') + '"/>';
    h += '<clipPath id="' + uid + '_q"><path d="' + sp.glass + '"/></clipPath><g clip-path="url(#' + uid + '_q)">' +
      '<path d="M ' + (gp.kaca.x0 + gp.kaca.w * 0.42) + ',0 L ' + (gp.kaca.x0 + gp.kaca.w * 0.52) + ',0 L ' + (gp.kaca.x0 + gp.kaca.w * 0.4) + ',60 L ' + (gp.kaca.x0 + gp.kaca.w * 0.3) + ',60 Z" fill="rgba(255,255,255,0.20)"/>' +
      '<path d="M ' + (gp.kaca.x0 + gp.kaca.w * 0.56) + ',0 L ' + (gp.kaca.x0 + gp.kaca.w * 0.59) + ',0 L ' + (gp.kaca.x0 + gp.kaca.w * 0.47) + ',60 L ' + (gp.kaca.x0 + gp.kaca.w * 0.44) + ',60 Z" fill="rgba(255,255,255,0.14)"/>' +
      '<rect x="0" y="' + (gp.kaca.y0) + '" width="200" height="2" fill="rgba(186,230,253,0.25)"/></g>';
    if (sp.floatD) h += '<path d="' + sp.floatD + '" fill="#0f172a" opacity="0.88"/>';
    if (sp.pillars) sp.pillars.forEach(function (pl) {
      var sl = (sp.a === 'bus_coach' || sp.a === 'g63' || sp.a === 'jimny' || sp.a === 'hino_box') ? 0 : 1.8;
      h += '<path d="M ' + pl[0] + ',' + (pl[1] + pl[3]) + ' L ' + (pl[0] + sl) + ',' + pl[1] + ' L ' + (pl[0] + pl[2] + sl) + ',' + pl[1] + ' L ' + (pl[0] + pl[2]) + ',' + (pl[1] + pl[3]) + ' Z" fill="#0f172a"/>';
    });
    if (sp.bedLine) h += '<line x1="' + sp.bedLine[0] + '" y1="' + sp.bedLine[1] + '" x2="' + sp.bedLine[2] + '" y2="' + sp.bedLine[3] + '" stroke="rgba(15,23,42,0.35)" stroke-width="1.2"/>';
    if (sp.bedWall) h += '<rect x="' + sp.bedWall[0] + '" y="' + sp.bedWall[1] + '" width="' + sp.bedWall[2] + '" height="' + sp.bedWall[3] + '" fill="' + wLo + '"/>';
    if (sp.teralis) h += '<line x1="112" y1="12" x2="112" y2="44" stroke="#3f3f46" stroke-width="1.6"/><line x1="110" y1="16" x2="117" y2="16" stroke="#3f3f46" stroke-width="1.2"/>';
    if (sp.crease) h += '<path d="' + sp.crease + '" fill="none" stroke="rgba(255,255,255,0.48)" stroke-width="1.4"/>';
    else h += '<line x1="34" y1="45" x2="162" y2="43" stroke="rgba(255,255,255,0.34)" stroke-width="1.1"/>';
    if (sp.sideMolding) h += '<rect x="64" y="55" width="72" height="4" rx="1.5" fill="#18181b"/>';
    if (typeof sp.chromeTrim === 'string') h += '<path d="' + sp.chromeTrim + '" fill="none" stroke="#e2c87d" stroke-width="1.8"/>';
    if (sp.chromeGrille) h += '<rect x="' + sp.chromeGrille[0] + '" y="' + sp.chromeGrille[1] + '" width="' + sp.chromeGrille[2] + '" height="' + sp.chromeGrille[3] + '" rx="1" fill="#cbd5e1"/>';
    if (sp.clad) {
      h += '<path d="M ' + (sp.wb - sp.wr - 4) + ',67 A ' + (sp.wr + 4) + ',' + (sp.wr + 4) + ' 0 0 1 ' + (sp.wb + sp.wr + 4) + ',67" fill="none" stroke="#18181b" stroke-width="3.6"/>';
      h += '<path d="M ' + (sp.wf - sp.wr - 4) + ',67 A ' + (sp.wr + 4) + ',' + (sp.wr + 4) + ' 0 0 1 ' + (sp.wf + sp.wr + 4) + ',67" fill="none" stroke="#18181b" stroke-width="3.6"/>';
    }
    if (sp.step) h += '<rect x="' + sp.step[0] + '" y="' + sp.step[1] + '" width="' + sp.step[2] + '" height="' + sp.step[3] + '" rx="1.2" fill="#18181b"/>';
    if (sp.exhaust) h += '<rect x="' + sp.exhaust[0] + '" y="' + sp.exhaust[1] + '" width="' + sp.exhaust[2] + '" height="' + sp.exhaust[3] + '" rx="1.2" fill="#e2e8f0" stroke="#475569" stroke-width="0.6"/>';
    if (sp.bumperF) h += '<rect x="' + sp.bumperF[0] + '" y="' + sp.bumperF[1] + '" width="' + sp.bumperF[2] + '" height="' + sp.bumperF[3] + '" rx="2" fill="#1e293b"/>';
    if (sp.mirror && !sp.premium && !POLES) h += '<ellipse cx="' + sp.mirror[0] + '" cy="' + sp.mirror[1] + '" rx="4.2" ry="2.6" fill="' + wLo + '" stroke="#0f172a" stroke-width="0.7"/>';
    if (sp.handles && !sp.premium && !POLES) sp.handles.forEach(function (hd) {
      h += '<rect x="' + hd[0] + '" y="' + hd[1] + '" width="6.5" height="2" rx="1" fill="' + (sp.chromeWin ? '#e2e8f0' : '#1e293b') + '"/>';
    });
    if (sp.cladding) h += '<clipPath id="' + uid + '_k"><path d="' + sp.body + '"/></clipPath><rect x="0" y="' + (sp.wy - 3) + '" width="200" height="8" fill="rgba(24,24,27,0.92)" clip-path="url(#' + uid + '_k)"/>';
    if (sp.drlBar) h += '<rect x="' + sp.drlBar[0] + '" y="' + sp.drlBar[1] + '" width="' + sp.drlBar[2] + '" height="' + sp.drlBar[3] + '" rx="1.5" fill="#e0f2fe" stroke="#38bdf8" stroke-width="0.6"/>';
    var dtS = detailMobil(sp, w) || detailPoles(sp, w); if (dtS) h += g.KK_MOTOR_DESAIN._ops.lukisSvg(dtS, uid + 'p');
    h += '<clipPath id="' + uid + '_a"><path d="' + sp.body + '"/></clipPath><g clip-path="url(#' + uid + '_a)">' +
      '<circle cx="' + sp.wb + '" cy="' + sp.wy + '" r="' + (sp.wr + 3.4) + '" fill="#090b0f"/><circle cx="' + sp.wf + '" cy="' + sp.wy + '" r="' + (sp.wr + 3.4) + '" fill="#090b0f"/></g>';
    if (sp.flare) h += '<path d="M ' + (sp.wb - sp.wr - 5) + ',' + sp.wy + ' A ' + (sp.wr + 5) + ',' + (sp.wr + 5) + ' 0 0 1 ' + (sp.wb + sp.wr + 5) + ',' + sp.wy + '" fill="none" stroke="#27272a" stroke-width="3" stroke-linecap="round"/><path d="M ' + (sp.wf - sp.wr - 5) + ',' + sp.wy + ' A ' + (sp.wr + 5) + ',' + (sp.wr + 5) + ' 0 0 1 ' + (sp.wf + sp.wr + 5) + ',' + sp.wy + '" fill="none" stroke="#27272a" stroke-width="3" stroke-linecap="round"/>';
    h += svgRoda(sp.wb, sp.wy, sp.wr, sp.rim, sp.caliper);
    h += svgRoda(sp.wf, sp.wy, sp.wr, sp.rim, sp.caliper);
    var dbr = detailBan(sp); if (dbr) h += g.KK_MOTOR_DESAIN._ops.lukisSvg(dbr, uid + 'r');
    h += '</svg>';
    return h;
  }

  /* ---------- 4. RENDER LIVE CANVAS 2D (100% IDENTIK + SUPIR, PENUMPANG, RODA BERPUTAR, LAMPU, KNAPOT) ---------- */
  function parsePathKeCanvas(cx, d) {
    var tok = d.match(/[MLCZmlcz]|-?\d*\.?\d+/g);
    if (!tok) return;
    var i = 0, cmd = 'M';
    cx.beginPath();
    while (i < tok.length) {
      if (/^[MLCZmlcz]$/.test(tok[i])) { cmd = tok[i++]; if (cmd === 'Z' || cmd === 'z') cx.closePath(); continue; }
      if (cmd === 'M') { cx.moveTo(+tok[i++], +tok[i++]); cmd = 'L'; }
      else if (cmd === 'L') { cx.lineTo(+tok[i++], +tok[i++]); }
      else if (cmd === 'C') { cx.bezierCurveTo(+tok[i++], +tok[i++], +tok[i++], +tok[i++], +tok[i++], +tok[i++]); }
      else { i++; }
    }
  }

  function gambarRodaCanvas(cx, rx, ry, r, pt, jenis, caliper) {
    var pv = profilVelg(jenis);
    cx.fillStyle = '#1b0f0d'; cx.beginPath(); cx.arc(rx, ry, r + 1.5, 0, Math.PI * 2); cx.fill();
    var tg = cx.createRadialGradient(rx - r * 0.16, ry - r * 0.26, r * 0.1, rx, ry, r);
    tg.addColorStop(0, '#3a3f47'); tg.addColorStop(0.7, '#16191e'); tg.addColorStop(1, '#07080a');
    cx.fillStyle = tg; cx.beginPath(); cx.arc(rx, ry, r, 0, Math.PI * 2); cx.fill();
    cx.strokeStyle = 'rgba(255,255,255,0.07)'; cx.lineWidth = r * 0.08; cx.beginPath(); cx.arc(rx, ry, r * 0.86, 0, Math.PI * 2); cx.stroke();
    cx.strokeStyle = 'rgba(255,255,255,0.16)'; cx.lineWidth = 0.9; cx.beginPath(); cx.arc(rx, ry, r * 0.89, Math.PI * 1.15, Math.PI * 1.6); cx.stroke();
    if (pv.ww) { cx.strokeStyle = '#f8fafc'; cx.lineWidth = r * 0.1; cx.beginPath(); cx.arc(rx, ry, r * 0.8, 0, Math.PI * 2); cx.stroke(); }
    var lg = cx.createLinearGradient(rx - r * 0.3, ry - r * 0.7, rx + r * 0.2, ry + r * 0.7);
    lg.addColorStop(0, pv.lip[0]); lg.addColorStop(0.5, pv.lip[1]); lg.addColorStop(1, pv.lip[2]);
    cx.fillStyle = lg; cx.beginPath(); cx.arc(rx, ry, r * 0.7, 0, Math.PI * 2); cx.fill();
    cx.fillStyle = pv.face; cx.beginPath(); cx.arc(rx, ry, r * 0.64, 0, Math.PI * 2); cx.fill();
    if (pv.n) {
      cx.fillStyle = '#6b7280'; cx.beginPath(); cx.arc(rx, ry, r * 0.52, 0, Math.PI * 2); cx.fill();
      cx.strokeStyle = '#4b5563'; cx.lineWidth = 0.8; cx.beginPath(); cx.arc(rx, ry, r * 0.44, 0, Math.PI * 2); cx.stroke();
      cx.fillStyle = '#374151'; cx.beginPath(); cx.arc(rx, ry, r * 0.28, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = '#1f2937';
      for (var dh = 0; dh < 8; dh++) { var adh = pt * 0.4 + dh * Math.PI / 4; cx.beginPath(); cx.arc(rx + Math.cos(adh) * r * 0.37, ry + Math.sin(adh) * r * 0.37, Math.max(0.35, r * 0.032), 0, Math.PI * 2); cx.fill(); }
      if (caliper) {
        cx.fillStyle = caliper; cx.fillRect(rx + r * 0.20, ry - r * 0.50, r * 0.26, r * 0.42);
        cx.fillStyle = '#e5e7eb';
        cx.beginPath(); cx.arc(rx + r * 0.33, ry - r * 0.36, r * 0.05, 0, Math.PI * 2); cx.fill();
        cx.beginPath(); cx.arc(rx + r * 0.33, ry - r * 0.20, r * 0.05, 0, Math.PI * 2); cx.fill();
      }
      var sg = cx.createLinearGradient(rx - r * 0.4, ry - r * 0.6, rx + r * 0.3, ry + r * 0.6);
      sg.addColorStop(0, pv.spk[0]); sg.addColorStop(1, pv.spk[1]);
      cx.fillStyle = sg; cx.strokeStyle = 'rgba(15,23,42,0.55)'; cx.lineWidth = 0.45; cx.lineJoin = 'round';
      cx.beginPath();
      for (var j = 0; j < pv.n; j++) {
        var q = titikJari(r, pt - Math.PI / 2 + j * Math.PI * 2 / pv.n, pv);
        cx.moveTo(rx + q[0][0], ry + q[0][1]); cx.lineTo(rx + q[1][0], ry + q[1][1]); cx.lineTo(rx + q[2][0], ry + q[2][1]); cx.lineTo(rx + q[3][0], ry + q[3][1]); cx.closePath();
      }
      cx.fill(); cx.stroke();
    } else {
      cx.fillStyle = '#3f4650';
      for (var i = 0; i < 6; i++) { var a = pt + i * Math.PI / 3 + 0.3; cx.beginPath(); cx.ellipse(rx + Math.cos(a) * r * 0.42, ry + Math.sin(a) * r * 0.42, r * 0.11, r * 0.07, a, 0, Math.PI * 2); cx.fill(); }
    }
    cx.fillStyle = lg; cx.beginPath(); cx.arc(rx, ry, r * 0.21, 0, Math.PI * 2); cx.fill();
    cx.fillStyle = '#cbd5e1'; cx.beginPath(); cx.arc(rx + Math.cos(pt + 2.7) * r * 0.60, ry + Math.sin(pt + 2.7) * r * 0.60, Math.max(0.45, r * 0.035), 0, Math.PI * 2); cx.fill();
    cx.fillStyle = '#374151';
    for (var b = 0; b < 5; b++) { var ab = pt + b * Math.PI * 0.4; cx.beginPath(); cx.arc(rx + Math.cos(ab) * r * 0.13, ry + Math.sin(ab) * r * 0.13, Math.max(0.45, r * 0.03), 0, Math.PI * 2); cx.fill(); }
    cx.fillStyle = '#1f2937'; cx.beginPath(); cx.arc(rx, ry, r * 0.07, 0, Math.PI * 2); cx.fill();
  }

  function gambarSiluetKabin(cx, x, y, baju, pegangHp) {
    /* Siluet realistis pengemudi / penumpang terlihat lembut di balik kaca mobil */
    /* P318: diperbesar 1,75x agar sebanding dengan orang di luar mobil */
    cx.save(); cx.translate(x, y + 7); cx.scale(1.5, 1.5); cx.translate(-x, -(y + 1));
    cx.fillStyle = baju || '#1f9a3f';
    cx.beginPath(); cx.arc(x, y + 3, 6.5, Math.PI, 0); cx.fill();
    cx.fillStyle = '#e5b887';
    cx.beginPath(); cx.arc(x, y - 5.5, 4.3, 0, Math.PI * 2); cx.fill();
    cx.fillStyle = '#18181b';
    cx.beginPath(); cx.arc(x - 0.5, y - 6.8, 4.2, Math.PI * 0.9, Math.PI * 2.05); cx.fill();
    cx.restore();
    if (pegangHp) {
      /* Cahaya layar HP kecil saat mangkal nunggu order */
      cx.fillStyle = '#38bdf8';
      cx.fillRect(x + 5, y - 4, 2.6, 4.2);
    }
  }

  function lukisLumpurMobilCanvas(cx, sp, pt, gerak, opt) {
    if (!opt || !opt.kotor || opt.kotor <= 0) return;
    var lv = (g.KK_REAL && g.KK_REAL.levelKotor) ? g.KK_REAL.levelKotor(opt.kotor) : Math.min(10, Math.ceil(opt.kotor));
    if (lv <= 0) return;
    var jenis = opt.jenisKotor || '';
    var isLumpur = jenis === 'lumpur' || lv >= 8;
    var isHujan = jenis === 'hujan' && !isLumpur;
    var cDark = isLumpur ? '#3b1f0b' : isHujan ? '#282520' : '#736048';
    var cMid = isLumpur ? '#5e3416' : isHujan ? '#443e36' : '#968062';
    var cDry = isLumpur ? '#85562b' : isHujan ? '#635c52' : '#b5a082';
    var intens = isLumpur ? (lv >= 8 ? Math.min(1, 0.35 + lv * 0.065) : Math.min(0.65, 0.18 + lv * 0.055)) : Math.min(0.32, 0.08 + lv * 0.03);
    var seed = Math.round((sp.wb || 40) * 7 + (sp.wf || 150) * 3);
    function pr(n) { var x = Math.sin(seed + n * 12.9898) * 43758.5453; return x - Math.floor(x); }

    /* 1. Lumpur & cipratan pada bodi mobil / kabin truk — bawah/spakbor dulu; lv >= 8 baru naik ke bodi atas */
    cx.save();
    parsePathKeCanvas(cx, sp.body);
    cx.clip();

    /* Lapisan gradien lumpur / air hujan naik dari tepi bawah bodi (sp.wy + 3); lv < 8 fokus bawah/ban, lv >= 8 naik ke bodi atas */
    var yBase = sp.wy + 3;
    var tinggi = lv >= 8 ? (16 + lv * 1.6) : (isLumpur ? (5 + lv * 0.9) : (3.5 + lv * 0.55));
    var grB = cx.createLinearGradient(0, yBase, 0, yBase - tinggi - 5);
    grB.addColorStop(0, cDark);
    grB.addColorStop(0.45, cMid);
    grB.addColorStop(0.84, cDry);
    grB.addColorStop(1, 'rgba(94,52,22,0)');
    cx.globalAlpha = isLumpur ? Math.min(0.92, 0.55 + lv * 0.04) : Math.min(0.45, intens * 1.15);
    cx.fillStyle = grB;
    cx.beginPath();
    cx.moveTo(0, yBase + 4);
    for (var xw = 0; xw <= 200; xw += 10) {
      var nearW = Math.min(Math.abs(xw - sp.wb), Math.abs(xw - sp.wf));
      var boostW = nearW < sp.wr + 16 ? (1 - nearW / (sp.wr + 16)) * (lv >= 8 ? (6 + lv * 0.9) : (3 + lv * 0.45)) : 0;
      var wave = (pr(xw * 0.31) - 0.35) * (lv >= 8 ? (3.5 + lv * 0.5) : 1.8);
      cx.lineTo(xw, yBase - tinggi - boostW + wave);
    }
    cx.lineTo(200, yBase + 4);
    cx.closePath();
    cx.fill();

    /* Kerak lumpur pekat melingkari tepi spakbor / wheel arch depan & belakang */
    [sp.wb, sp.wf].forEach(function (wx, wi) {
      var archR = sp.wr + (lv >= 8 ? (4.5 + lv * 0.4) : (2.8 + lv * 0.28));
      var grA = cx.createRadialGradient(wx, sp.wy, sp.wr + 0.8, wx, sp.wy, archR + (lv >= 8 ? 7 : 4));
      grA.addColorStop(0, cDark);
      grA.addColorStop(0.58, cMid);
      grA.addColorStop(1, 'rgba(94,52,22,0)');
      cx.globalAlpha = isLumpur ? Math.min(0.94, 0.50 + lv * 0.05) : Math.min(0.48, 0.16 + lv * 0.04);
      cx.fillStyle = grA;
      cx.beginPath(); cx.arc(wx, sp.wy, archR + (lv >= 8 ? 7 : 4), Math.PI * 0.92, Math.PI * 2.08); cx.fill();

      /* Kipas cipratan lumpur: lv < 8 rendah di belakang ban & kolong; lv >= 8 naik menyapu pintu */
      var nSpray = lv >= 8 ? Math.min(34, 8 + lv * 3) : Math.min(14, 4 + lv * 1.5);
      for (var s = 0; s < nSpray; s++) {
        var r1 = pr(wi * 100 + s * 3 + 1), r2 = pr(wi * 100 + s * 3 + 2), r3 = pr(wi * 100 + s * 3 + 3);
        var dist = sp.wr * 0.78 + r1 * (lv >= 8 ? (16 + lv * 4.2) : (8 + lv * 1.4));
        var ang = Math.PI + (r2 * (lv >= 8 ? 0.78 : 0.34) - 0.12);
        var sx = wx - Math.cos(ang - Math.PI) * dist;
        var sy = sp.wy - Math.sin(ang - Math.PI) * dist * (lv >= 8 ? 0.72 : 0.32) + (r3 - 0.45) * 2.5;
        var rx = 1.2 + r3 * (lv >= 8 ? (1.8 + lv * 0.25) : 1.5);
        var ry = 0.75 + r2 * (lv >= 8 ? (1.0 + lv * 0.14) : 0.9);
        cx.globalAlpha = (isLumpur ? Math.min(0.92, 0.48 + lv * 0.05) : 0.32) * (0.65 + r1 * 0.35);
        cx.fillStyle = s % 3 === 0 ? cDark : s % 3 === 1 ? cMid : cDry;
        cx.beginPath(); cx.ellipse(sx, sy, rx, ry, -0.22 - r2 * 0.35, 0, Math.PI * 2); cx.fill();
      }
    });

    /* Tetesan lelehan air lumpur turun di panel pintu hanya saat lumpur berat (~sebulanan, lv >= 8) */
    if (lv >= 8) {
      cx.strokeStyle = cDark; cx.lineWidth = 0.85; cx.lineCap = 'round';
      cx.globalAlpha = Math.min(0.62, 0.22 + lv * 0.04);
      for (var dr = 0; dr < lv + 3; dr++) {
        var dx = 22 + pr(dr * 11 + 7) * 154;
        var dy = sp.wy - 4 - pr(dr * 13 + 9) * (10 + lv * 1.6);
        cx.beginPath(); cx.moveTo(dx, dy); cx.lineTo(dx - 0.6, dy + 4 + pr(dr * 5) * 7); cx.stroke();
      }
    }
    cx.restore();

    /* 2. Lumpur khusus boks aluminium truk — 100% di-clip ke sp.boxTruk */
    if (sp.boxTruk) {
      var bx = sp.boxTruk;
      cx.save();
      cx.beginPath(); cx.rect(bx[0], bx[1], bx[2], bx[3]); cx.clip();
      var bBot = bx[1] + bx[3];
      var bH = lv >= 8 ? (10 + lv * 2.5) : (4 + lv * 0.9);
      var grBox = cx.createLinearGradient(0, bBot, 0, bBot - bH - 6);
      grBox.addColorStop(0, cDark); grBox.addColorStop(0.5, cMid); grBox.addColorStop(1, 'rgba(94,52,22,0)');
      cx.globalAlpha = isLumpur ? Math.min(0.90, 0.55 + lv * 0.04) : Math.min(0.45, intens * 1.1);
      cx.fillStyle = grBox;
      cx.beginPath(); cx.moveTo(bx[0], bBot + 2);
      for (var tx = bx[0]; tx <= bx[0] + bx[2]; tx += 12) {
        var nWb = Math.abs(tx - sp.wb);
        var bBoost = nWb < 34 ? (1 - nWb / 34) * (lv >= 8 ? (8 + lv * 1.4) : (3 + lv * 0.5)) : 0;
        cx.lineTo(tx, bBot - bH - bBoost + (pr(tx * 0.27) - 0.4) * 4);
      }
      cx.lineTo(bx[0] + bx[2], bBot + 2); cx.closePath(); cx.fill();
      if (lv >= 8) {
        for (var tb = 0; tb < 6 + lv * 3; tb++) {
          var tbx = bx[0] + pr(tb * 7 + 21) * bx[2];
          var tby = bBot - 2 - pr(tb * 9 + 33) * (12 + lv * 3.0);
          cx.globalAlpha = Math.min(0.88, 0.35 + lv * 0.055);
          cx.fillStyle = tb % 2 === 0 ? cDark : cMid;
          cx.beginPath(); cx.ellipse(tbx, tby, 1.8 + pr(tb * 3) * 2.6, 1.0 + pr(tb * 5) * 1.4, -0.25, 0, Math.PI * 2); cx.fill();
        }
      }
      cx.restore();
    }

    /* 3. Debu / cipratan di kaca hanya saat sangat kotor (~sebulanan, lv >= 8) */
    if (lv >= 8 && sp.glass) {
      cx.save();
      parsePathKeCanvas(cx, sp.glass);
      cx.clip();
      var gpkM = garisPintu(sp);
      var ky0 = gpkM.kaca.y0 || 18;
      var grGl = cx.createLinearGradient(0, ky0 + 26, 0, ky0 + 8);
      grGl.addColorStop(0, cDry); grGl.addColorStop(1, 'rgba(133,86,43,0)');
      cx.globalAlpha = Math.min(0.42, (lv - 2) * 0.052);
      cx.fillStyle = grGl; cx.fillRect(0, ky0 + 8, 200, 22);
      /* Titik percikan lumpur di sudut bawah kaca */
      for (var gs = 0; gs < lv * 2; gs++) {
        var gsx = gpkM.kaca.x0 + pr(gs * 19 + 4) * gpkM.kaca.w;
        var gsy = ky0 + 16 + pr(gs * 23 + 8) * 10;
        cx.globalAlpha = Math.min(0.55, 0.16 + lv * 0.04);
        cx.fillStyle = gs % 2 ? cMid : cDry;
        cx.beginPath(); cx.arc(gsx, gsy, 0.75 + pr(gs * 7) * 0.9, 0, Math.PI * 2); cx.fill();
      }
      cx.restore();
    }

    /* 4. Lumpur menempel langsung pada tapak ban & pelek yang ikut berputar mengikuti pt! */
    [sp.wb, sp.wf].forEach(function (wx, wi) {
      cx.save();
      cx.beginPath(); cx.arc(wx, sp.wy, sp.wr + 0.6, 0, Math.PI * 2); cx.clip();
      /* Cincin tapak ban berlumpur tebal */
      cx.strokeStyle = cMid; cx.lineWidth = Math.min(sp.wr * 0.36, 1.4 + lv * 0.36);
      cx.globalAlpha = Math.min(0.92, 0.28 + lv * 0.072);
      cx.beginPath(); cx.arc(wx, sp.wy, sp.wr * 0.86, 0, Math.PI * 2); cx.stroke();
      /* Gumpalan lumpur di dinding ban & pelek berputar nyata */
      var nChunk = Math.min(12, 3 + lv);
      for (var c = 0; c < nChunk; c++) {
        var angC = pt + (c * Math.PI * 2 / nChunk) + wi * 0.7;
        var radC = sp.wr * (0.48 + pr(c * 17 + wi) * 0.44);
        var cxP = wx + Math.cos(angC) * radC;
        var cyP = sp.wy + Math.sin(angC) * radC;
        cx.globalAlpha = Math.min(0.94, 0.36 + lv * 0.065);
        cx.fillStyle = c % 2 === 0 ? cDark : cDry;
        cx.beginPath(); cx.ellipse(cxP, cyP, 1.5 + lv * 0.16, 1.0 + lv * 0.1, angC, 0, Math.PI * 2); cx.fill();
      }
      cx.restore();
    });

    /* 5. Semprotan partikel lumpur/air di belakang roda saat mobil/truk melaju */
    if (gerak && lv >= 4) {
      cx.save();
      [sp.wb, sp.wf].forEach(function (wx, wi) {
        for (var f = 0; f < 4; f++) {
          var ph = (Math.abs(pt) * 16 + f * 7 + wi * 3.5) % 22;
          cx.globalAlpha = Math.max(0, (1 - ph / 22) * 0.82);
          cx.fillStyle = f % 2 === 0 ? cDark : cMid;
          cx.beginPath();
          cx.arc(wx - sp.wr * 0.85 - ph * 1.15, sp.wy + sp.wr * 0.25 - Math.sin((ph / 22) * Math.PI) * (7 + lv * 0.6), 1.0 + (1 - ph / 22) * 1.2, 0, Math.PI * 2);
          cx.fill();
        }
      });
      cx.restore();
    }
  }

  function gambarCanvas(cx, id, bentuk, pt, lampuNyala, warnaKustom, opt) {
    opt = opt || {};
    var sp = ambilSpek(id, bentuk);
    var w = warnaKustom || sp.w || '#cbd5e1';
    var gerak = !!(pt && Math.abs(pt) > 0.001);
    var bob = gerak ? Math.sin(pt * 2.2) * 0.65 : 0;
    var skala = sp.a === 'hino_box' ? 0.9 : sp.a === 'airev' ? 0.63 : (sp.a === 'brio' || sp.a === 'agya_ayla' || sp.a === 'binguoev') ? 0.64 :
      (sp.a === 'flagship_suv' || sp.a === 'fortuner' || sp.a === 'pajerosport' || sp.a === 'g63' || sp.a === 'luxvan' || sp.a === 'hiace' || sp.a === 'staria') ? 0.72 : 0.67;

    /* Bayangan jalan */
    cx.fillStyle = 'rgba(0,0,0,0.44)';
    cx.beginPath(); cx.ellipse(0, 2, 86 * skala, 5.5, 0, 0, Math.PI * 2); cx.fill();

    cx.save();
    cx.translate(-100 * skala, -82 * skala + bob);
    cx.scale(skala, skala);

    /* Asap knalpot tipis animasi saat mobil non-EV melaju */
    if (gerak && !sp.ev) {
      var pf = (Math.abs(pt) * 2.4) % 1;
      cx.fillStyle = 'rgba(226,232,240,' + (0.28 * (1 - pf)).toFixed(2) + ')';
      cx.beginPath(); cx.arc(6 - pf * 22, 74 - pf * 5, 3 + pf * 4.5, 0, Math.PI * 2); cx.fill();
    }

    var sprM = SPRITE_MOBIL[sp.bid];
    if (sprM) {
      var imSpr = ambilSpriteMobilImg(sp.bid);
      if (imSpr && imSpr.complete && imSpr.naturalWidth > 0) {
        cx.fillStyle = 'rgba(2,6,23,0.68)';
        cx.beginPath(); cx.ellipse(sprM.wb, 82.6, sprM.wr * 1.15, 2.6, 0, 0, Math.PI * 2); cx.fill();
        cx.beginPath(); cx.ellipse(sprM.wf, 82.6, sprM.wr * 1.15, 2.6, 0, 0, Math.PI * 2); cx.fill();
        cx.imageSmoothingEnabled = true;
        try { cx.imageSmoothingQuality = 'high'; } catch (e) {}
        cx.drawImage(imSpr, sprM.dx, sprM.dy, sprM.dw, sprM.dh);
        if (gerak) {
          gambarPutarRodaSprite(cx, sprM.wb, sprM.wy, sprM.wr, pt || 0);
          gambarPutarRodaSprite(cx, sprM.wf, sprM.wy, sprM.wr, pt || 0);
        }
        if (opt.mangkal && Math.floor((new Date().getTime()) / 550) % 2 === 0) {
          cx.fillStyle = 'rgba(250,204,21,0.88)';
          cx.beginPath(); cx.arc(sprM.head[0] + sprM.head[2] - 2, sprM.head[1] + 2, 2.6, 0, Math.PI * 2); cx.fill();
          cx.beginPath(); cx.arc(sprM.dx + 4, sprM.head[1] + 1, 2.4, 0, Math.PI * 2); cx.fill();
        }
        lukisLumpurMobilCanvas(cx, sp, pt, gerak, opt);
        if (lampuNyala) {
          var lxm = sprM.head[0] + sprM.head[2], lym = sprM.head[1] + sprM.head[3] * 0.5;
          var grLm = cx.createRadialGradient(lxm, lym, 0, lxm + 20, lym, 88);
          grLm.addColorStop(0, 'rgba(224,242,254,0.72)'); grLm.addColorStop(1, 'rgba(224,242,254,0)');
          cx.fillStyle = grLm;
          cx.beginPath(); cx.moveTo(lxm, lym - 8); cx.lineTo(lxm + 94, lym - 32); cx.lineTo(lxm + 94, lym + 32); cx.lineTo(lxm, lym + 10); cx.closePath(); cx.fill();
        }
        cx.restore();
        return true;
      }
    }

    if (sp.sultanV2) {
      var cfgS = SULTAN_STUDIO[sp.sultanId];
      if (cfgS) {
        cx.save();
        cx.scale(0.5, 0.5);
        var oSc = rakitSultanStudio(sp, w, pt || 0, true);
        if (oSc) stCanvas(cx, oSc);
        cx.restore();
        if (opt.adaSupir || opt.adaPenumpang) {
          cx.save(); parsePathKeCanvas(cx, sp.glass); cx.clip();
          if (opt.adaSupir && sp.drvX) {
            if (opt.tampilan && g.KK_ADEGAN && g.KK_ADEGAN.gambarKepalaMini) {
              var dyDs = sp.drvY || 44, kDrs = 1.65, bDrs = dyDs + 7;
              cx.fillStyle = opt.baju || '#1f9a3f';
              cx.beginPath(); cx.moveTo(sp.drvX - 7 * kDrs, bDrs); cx.quadraticCurveTo(sp.drvX, bDrs - 10 * kDrs, sp.drvX + 7 * kDrs, bDrs); cx.closePath(); cx.fill();
              g.KK_ADEGAN.gambarKepalaMini(cx, sp.drvX, bDrs - 14.5 * kDrs, 5.2 * kDrs, opt.gender || 'cewek', opt.tampilan, { usia: opt.usia, tanpaLeher: true, baju: opt.baju });
            } else {
              gambarSiluetKabin(cx, sp.drvX, sp.drvY || 44, opt.baju || '#1f9a3f', !!opt.mangkal);
            }
          }
          if (opt.adaPenumpang && sp.paxX) gambarSiluetKabin(cx, sp.paxX, sp.drvY || 44, '#64748b', false);
          cx.fillStyle = 'rgba(15,23,42,0.22)'; cx.fillRect(0, 0, 200, 62);
          cx.restore();
        }
        cx.save();
        cx.scale(0.5, 0.5);
        stCanvas(cx, rodaStudioOps(cfgS.wb, cfgS.wy, cfgS.wr, pt || 0, cfgS.rimS, cfgS.caliper));
        stCanvas(cx, rodaStudioOps(cfgS.wf, cfgS.wy, cfgS.wr, pt || 0, cfgS.rimS, cfgS.caliper));
        cx.restore();
        lukisLumpurMobilCanvas(cx, sp, pt, gerak, opt);
        if (lampuNyala) {
          var lxs = sp.head ? (sp.head[0] + sp.head[2]) : 188, lys = sp.head ? (sp.head[1] + sp.head[3] * 0.5) : 56;
          var grLs = cx.createRadialGradient(lxs, lys, 0, lxs + 20, lys, 86);
          grLs.addColorStop(0, 'rgba(224,242,254,0.68)'); grLs.addColorStop(1, 'rgba(224,242,254,0)');
          cx.fillStyle = grLs;
          cx.beginPath(); cx.moveTo(lxs, lys - 8); cx.lineTo(lxs + 92, lys - 32); cx.lineTo(lxs + 92, lys + 32); cx.lineTo(lxs, lys + 10); cx.closePath(); cx.fill();
        }
        cx.restore();
        return true;
      }
    }

    var bg = cx.createLinearGradient(0, 12, 0, 70);
    bg.addColorStop(0, geserHex(w, 52));
    bg.addColorStop(0.30, geserHex(w, 12));
    bg.addColorStop(0.56, w);
    bg.addColorStop(0.78, geserHex(w, -18));
    bg.addColorStop(1, geserHex(w, -54));

    var gl = cx.createLinearGradient(0, 12, 14, 44);
    gl.addColorStop(0, '#475569'); gl.addColorStop(0.35, '#0f172a'); gl.addColorStop(0.75, '#020617'); gl.addColorStop(1, '#1e293b');

    if (sp.spare) {
      cx.fillStyle = '#111827'; cx.fillRect(sp.spare[0], sp.spare[1], sp.spare[2], sp.spare[3]);
      cx.fillStyle = geserHex(w, -20); cx.fillRect(sp.spare[0] + 2, sp.spare[1] + 4, sp.spare[2] - 4, sp.spare[3] - 8);
    }
    if (sp.rollbar) { cx.strokeStyle = '#1e293b'; cx.lineWidth = 3.6; parsePathKeCanvas(cx, sp.rollbar); cx.stroke(); }
    if (sp.roofRail) { cx.fillStyle = '#334155'; cx.fillRect(sp.roofRail[0], sp.roofRail[1], sp.roofRail[2], 3); }
    if (sp.spoiler) { cx.fillStyle = '#0f172a'; cx.fillRect(sp.spoiler[0], sp.spoiler[1], sp.spoiler[2], sp.spoiler[3]); }
    if (sp.sideTank) { cx.fillStyle = '#1e293b'; cx.fillRect(sp.sideTank[0], sp.sideTank[1], sp.sideTank[2], sp.sideTank[3]); }

    var gpk = garisPintu(sp);
    /* P179: bayangan kontak ban di aspal */
    cx.fillStyle = 'rgba(2,6,23,0.5)';
    [sp.wb, sp.wf].forEach(function (wx) { cx.beginPath(); cx.ellipse(wx, sp.wy + sp.wr, sp.wr * 1.05, 2.2, 0, 0, Math.PI * 2); cx.fill(); });
    var dbC = detailBawahMobil(sp); if (dbC) g.KK_MOTOR_DESAIN._ops.lukisCanvas(cx, dbC);
    parsePathKeCanvas(cx, sp.body);
    cx.fillStyle = bg; cx.fill();
    cx.save(); cx.clip();
    var shg = cx.createLinearGradient(0, sp.wy - 16, 0, sp.wy + 14);
    shg.addColorStop(0, 'rgba(0,0,0,0)'); shg.addColorStop(1, 'rgba(0,0,0,0.38)');
    cx.fillStyle = shg; cx.fillRect(0, sp.wy - 16, 200, 30);
    var hig = cx.createLinearGradient(0, gpk.belt - 1, 0, gpk.belt + 6);
    hig.addColorStop(0, 'rgba(255,255,255,0)'); hig.addColorStop(0.6, 'rgba(255,255,255,0.42)'); hig.addColorStop(1, 'rgba(255,255,255,0)');
    cx.fillStyle = hig; cx.fillRect(0, gpk.belt - 1, 200, 7);
    cx.fillStyle = 'rgba(255,255,255,0.07)';
    cx.beginPath(); cx.moveTo(gpk.kaca.x0 + 6, 0); cx.lineTo(gpk.kaca.x0 + 26, 0); cx.lineTo(gpk.kaca.x0 - 4, 90); cx.lineTo(gpk.kaca.x0 - 24, 90); cx.closePath(); cx.fill();
    cx.fillStyle = 'rgba(255,255,255,0.35)'; cx.fillRect(0, gpk.atap, 200, 1.6);
    cx.restore();
    parsePathKeCanvas(cx, sp.body);
    cx.strokeStyle = 'rgba(15,23,42,0.78)'; cx.lineWidth = 0.95; cx.lineJoin = 'round'; cx.stroke();
    gpk.garis.forEach(function (gl) {
      cx.strokeStyle = 'rgba(15,23,42,0.42)'; cx.lineWidth = 0.7; cx.beginPath(); cx.moveTo(gl[0], gl[1]); cx.lineTo(gl[0] + 0.6, gl[2]); cx.stroke();
      cx.strokeStyle = 'rgba(255,255,255,0.22)'; cx.lineWidth = 0.5; cx.beginPath(); cx.moveTo(gl[0] + 0.8, gl[1]); cx.lineTo(gl[0] + 1.4, gl[2]); cx.stroke();
    });

    if (sp.roof) {
      cx.save(); parsePathKeCanvas(cx, sp.body); cx.clip();
      cx.fillStyle = sp.roof; cx.fillRect(0, 0, 200, sp.roofH || 23); cx.restore();
    }
    if (sp.cPillarAccent) {
      cx.fillStyle = sp.cPillarAccent;
      cx.beginPath(); cx.moveTo(28, 37); cx.lineTo(36, 20); cx.lineTo(42, 20); cx.lineTo(34, 37); cx.closePath(); cx.fill();
    }

    if (sp.boxTruk) lukisBoksTruk(cx, sp);
    /* Kaca & isi kabin (supir + penumpang terlihat hidup saat mangkal & narik!) */
    parsePathKeCanvas(cx, sp.glass);
    cx.fillStyle = gl; cx.fill();
    if (opt.adaSupir || opt.adaPenumpang) {
      cx.save(); parsePathKeCanvas(cx, sp.glass); cx.clip();
      if (opt.adaSupir && sp.drvX) {
        if (opt.tampilan && g.KK_ADEGAN && g.KK_ADEGAN.gambarKepalaMini) {
          var dyD = sp.drvY || 35;
          /* P316: pengemudi digambar 1,75x agar tidak tampak lebih kecil daripada pengendara motor */
          var kDr = 1.75, bDr = dyD + 8;
          cx.fillStyle = opt.baju || '#1f9a3f';
          cx.beginPath(); cx.moveTo(sp.drvX - 7 * kDr, bDr); cx.quadraticCurveTo(sp.drvX, bDr - 10 * kDr, sp.drvX + 7 * kDr, bDr); cx.closePath(); cx.fill();
          g.KK_ADEGAN.gambarKepalaMini(cx, sp.drvX, bDr - 14.8 * kDr, 5.4 * kDr, opt.gender || 'cewek', opt.tampilan, { usia: opt.usia, tanpaLeher: true, baju: opt.baju });
        } else {
          gambarSiluetKabin(cx, sp.drvX, sp.drvY || 35, opt.baju || '#1f9a3f', !!opt.mangkal);
        }
      }
      if (opt.adaPenumpang && sp.paxX) gambarSiluetKabin(cx, sp.paxX, sp.drvY || 35, '#64748b', false);
      /* Lapisan kaca film tipis di atas siluet kabin agar menyatu alami */
      cx.fillStyle = 'rgba(15,23,42,0.22)'; cx.fillRect(0, 0, 200, 50);
      cx.restore();
    }
    parsePathKeCanvas(cx, sp.glass); cx.strokeStyle = sp.chromeWin ? '#cbd5e1' : '#0f172a'; cx.lineWidth = sp.chromeWin ? 1.5 : 1.0; cx.lineJoin = 'round'; cx.stroke();
    cx.save(); parsePathKeCanvas(cx, sp.glass); cx.clip();
    var kx = gpk.kaca.x0, kw = gpk.kaca.w;
    cx.fillStyle = 'rgba(255,255,255,0.20)'; cx.beginPath(); cx.moveTo(kx + kw * 0.42, 0); cx.lineTo(kx + kw * 0.52, 0); cx.lineTo(kx + kw * 0.4, 60); cx.lineTo(kx + kw * 0.3, 60); cx.closePath(); cx.fill();
    cx.fillStyle = 'rgba(255,255,255,0.14)'; cx.beginPath(); cx.moveTo(kx + kw * 0.56, 0); cx.lineTo(kx + kw * 0.59, 0); cx.lineTo(kx + kw * 0.47, 60); cx.lineTo(kx + kw * 0.44, 60); cx.closePath(); cx.fill();
    cx.fillStyle = 'rgba(186,230,253,0.25)'; cx.fillRect(0, gpk.kaca.y0, 200, 2);
    cx.restore();

    if (sp.floatD) { parsePathKeCanvas(cx, sp.floatD); cx.fillStyle = '#0f172a'; cx.fill(); }
    if (sp.pillars) {
      var slC = (sp.a === 'bus_coach' || sp.a === 'g63' || sp.a === 'jimny' || sp.a === 'hino_box') ? 0 : 1.8;
      cx.fillStyle = '#0f172a';
      sp.pillars.forEach(function (pl) {
        cx.beginPath(); cx.moveTo(pl[0], pl[1] + pl[3]); cx.lineTo(pl[0] + slC, pl[1]); cx.lineTo(pl[0] + pl[2] + slC, pl[1]); cx.lineTo(pl[0] + pl[2], pl[1] + pl[3]); cx.closePath(); cx.fill();
      });
    }
    if (sp.bedLine) {
      if (opt.muatanPikap) {
        /* P339: Muatan barang & kargo di bak pikap saat mengantar order Mode Pick Up */
        var bY = sp.bedLine[1] - 4, bX0 = sp.bedLine[0] + 4, bX1 = sp.bedLine[2] - 4;
        cx.fillStyle = '#c2854b'; cx.strokeStyle = '#3b2826'; cx.lineWidth = 1;
        cx.fillRect(bX0, bY - 14, 34, 15); cx.strokeRect(bX0, bY - 14, 34, 15);
        cx.fillStyle = '#3b82f6';
        cx.fillRect(bX0 + 36, bY - 18, 32, 19); cx.strokeRect(bX0 + 36, bY - 18, 32, 19);
        cx.fillStyle = '#eab308';
        cx.fillRect(Math.min(bX1 - 24, bX0 + 70), bY - 12, 24, 13); cx.strokeRect(Math.min(bX1 - 24, bX0 + 70), bY - 12, 24, 13);
        cx.strokeStyle = '#f8fafc'; cx.lineWidth = 1.2;
        cx.beginPath(); cx.moveTo(bX0, bY - 4); cx.lineTo(Math.min(bX1, bX0 + 94), bY - 8); cx.stroke();
      }
      cx.strokeStyle = 'rgba(15,23,42,0.38)'; cx.lineWidth = 1.3; cx.beginPath(); cx.moveTo(sp.bedLine[0], sp.bedLine[1]); cx.lineTo(sp.bedLine[2], sp.bedLine[3]); cx.stroke();
    }
    if (sp.bedWall) { cx.fillStyle = geserHex(w, -50); cx.fillRect(sp.bedWall[0], sp.bedWall[1], sp.bedWall[2], sp.bedWall[3]); }
    if (sp.teralis) { cx.strokeStyle = '#3f3f46'; cx.lineWidth = 1.6; cx.beginPath(); cx.moveTo(112, 12); cx.lineTo(112, 44); cx.stroke(); }
    if (sp.crease) { cx.strokeStyle = 'rgba(255,255,255,0.52)'; cx.lineWidth = 1.4; parsePathKeCanvas(cx, sp.crease); cx.stroke(); }
    else { cx.strokeStyle = 'rgba(255,255,255,0.36)'; cx.lineWidth = 1.1; cx.beginPath(); cx.moveTo(34, 45); cx.lineTo(162, 43); cx.stroke(); }
    if (sp.sideMolding) { cx.fillStyle = '#18181b'; cx.fillRect(64, 55, 72, 4); }
    if (typeof sp.chromeTrim === 'string') { cx.strokeStyle = '#e2c87d'; cx.lineWidth = 2; parsePathKeCanvas(cx, sp.chromeTrim); cx.stroke(); }
    if (sp.chromeGrille) { cx.fillStyle = '#cbd5e1'; cx.fillRect(sp.chromeGrille[0], sp.chromeGrille[1], sp.chromeGrille[2], sp.chromeGrille[3]); }

    if (sp.clad) {
      cx.strokeStyle = '#18181b'; cx.lineWidth = 3.8;
      cx.beginPath(); cx.arc(sp.wb, 67, sp.wr + 4, Math.PI, 0); cx.stroke();
      cx.beginPath(); cx.arc(sp.wf, 67, sp.wr + 4, Math.PI, 0); cx.stroke();
    }
    if (sp.step) { cx.fillStyle = '#18181b'; cx.fillRect(sp.step[0], sp.step[1], sp.step[2], sp.step[3]); }
    if (sp.exhaust) { cx.fillStyle = '#e2e8f0'; cx.fillRect(sp.exhaust[0], sp.exhaust[1], sp.exhaust[2], sp.exhaust[3]); }
    if (sp.bumperF) { cx.fillStyle = '#1e293b'; cx.fillRect(sp.bumperF[0], sp.bumperF[1], sp.bumperF[2], sp.bumperF[3]); }
    if (sp.mirror && !sp.premium && !POLES) { cx.fillStyle = geserHex(w, -48); cx.beginPath(); cx.ellipse(sp.mirror[0], sp.mirror[1], 4.2, 2.6, 0, 0, Math.PI * 2); cx.fill(); }
    if (sp.handles && !sp.premium && !POLES) { cx.fillStyle = sp.chromeWin ? '#e2e8f0' : '#1e293b'; sp.handles.forEach(function (hd) { cx.fillRect(hd[0], hd[1], 6.5, 2); }); }

    if (sp.cladding) { cx.save(); parsePathKeCanvas(cx, sp.body); cx.clip(); cx.fillStyle = 'rgba(24,24,27,0.92)'; cx.fillRect(0, sp.wy - 3, 200, 8); cx.restore(); }
    if (sp.drlBar) { cx.fillStyle = '#e0f2fe'; cx.fillRect(sp.drlBar[0], sp.drlBar[1], sp.drlBar[2], sp.drlBar[3]); }
    var dtC = detailMobil(sp, w) || detailPoles(sp, w); if (dtC) g.KK_MOTOR_DESAIN._ops.lukisCanvas(cx, dtC);

    /* Lampu hazard kuning berkedip pelan saat mangkal menunggu penumpang */
    if (opt.mangkal && Math.floor((new Date().getTime()) / 550) % 2 === 0) {
      cx.fillStyle = '#facc15';
      if (sp.head) cx.fillRect(sp.head[0] + sp.head[2] - 3, sp.head[1], 3.5, 4);
      if (sp.tail) cx.fillRect(sp.tail[0], sp.tail[1] + 2, 3.5, 4);
    }

    /* P136: lengkung bodi (wheel arch) jet-black + lip kilau di sekeliling roda agar tampak seperti mobil asli */
    cx.save(); parsePathKeCanvas(cx, sp.body); cx.clip();
    [sp.wb, sp.wf].forEach(function (wx) {
      cx.fillStyle = '#090b0f'; cx.beginPath(); cx.arc(wx, sp.wy, sp.wr + 3.4, 0, Math.PI * 2); cx.fill();
      cx.strokeStyle = 'rgba(255,255,255,0.28)'; cx.lineWidth = 0.85; cx.beginPath(); cx.arc(wx, sp.wy, sp.wr + 3.8, Math.PI * 1.08, Math.PI * 1.92); cx.stroke();
    });
    cx.restore();
    if (sp.flare) { cx.strokeStyle = '#27272a'; cx.lineWidth = 3; cx.lineCap = 'round'; [sp.wb, sp.wf].forEach(function (wx) { cx.beginPath(); cx.arc(wx, sp.wy, sp.wr + 5, Math.PI * 1.04, Math.PI * 1.96); cx.stroke(); }); }
    gambarRodaCanvas(cx, sp.wb, sp.wy, sp.wr, pt, sp.rim, sp.caliper);
    gambarRodaCanvas(cx, sp.wf, sp.wy, sp.wr, pt, sp.rim, sp.caliper);
    var dbrC = detailBan(sp); if (dbrC) g.KK_MOTOR_DESAIN._ops.lukisCanvas(cx, dbrC);

    /* P255 (Poin 3): Lumpur, cipratan hujan & debu 100% presisi mengikuti kontur bodi, spakbor, bak truk, kaca & roda berputar! */
    lukisLumpurMobilCanvas(cx, sp, pt, gerak, opt);

    if (lampuNyala) {
      var lx = sp.head ? (sp.head[0] + sp.head[2]) : 186;
      var ly = sp.head ? (sp.head[1] + sp.head[3] * 0.5) : 48;
      var grL = cx.createRadialGradient(lx, ly, 0, lx + 20, ly, 86);
      grL.addColorStop(0, 'rgba(224,242,254,0.68)');
      grL.addColorStop(1, 'rgba(224,242,254,0)');
      cx.fillStyle = grL;
      cx.beginPath(); cx.moveTo(lx, ly - 8); cx.lineTo(lx + 92, ly - 32); cx.lineTo(lx + 92, ly + 32); cx.lineTo(lx, ly + 10); cx.closePath(); cx.fill();
    }

    cx.restore();
    return true;
  }

  /* P493: posisi lampu depan dalam koordinat lokal mobil (sebelum skala adegan) agar sorot lampu jatuh tepat di lampu, bukan di ban */
  function titikLampu(id, bentuk) {
    var sp = ambilSpek(id, bentuk);
    var sprM = SPRITE_MOBIL[sp.bid];
    var h = (sprM && sprM.head) ? sprM.head : sp.head;
    var skala = sp.a === 'hino_box' ? 0.9 : sp.a === 'airev' ? 0.63 : (sp.a === 'brio' || sp.a === 'agya_ayla' || sp.a === 'binguoev') ? 0.64 :
      (sp.a === 'flagship_suv' || sp.a === 'fortuner' || sp.a === 'pajerosport' || sp.a === 'g63' || sp.a === 'luxvan' || sp.a === 'hiace' || sp.a === 'staria') ? 0.72 : 0.67;
    var lx = h ? (h[0] + h[2]) : 186, ly = h ? (h[1] + h[3] * 0.5) : 48;
    return { x: (lx - 100) * skala, y: (ly - 82) * skala };
  }
  g.KK_MOBIL_DESAIN = {
    SPEK: SPEK,
    titikLampu: titikLampu,
    htmlPreview: htmlPreview,
    gambarCanvas: gambarCanvas
  };
})(typeof window !== 'undefined' ? window : this);
