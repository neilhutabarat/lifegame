/* adegan_hb.js — modul terpisah khusus render anatomi & pose HB di ranjang (terpisah dari adegan.js) */
(function (g) {
  'use strict';
  var HB_GARIS = 'rgba(120,72,62,0.28)';
  var _hbLintasan = 0;
  var _hbWaktu = 0;
  var _hbLastT = 0;
  var _hbPakaiKondom = false;
  var _hbFase = { var2j: 0, cepat45: 0, doggy: 0, cewekAtas: 0, duduk: 0 };

  function _hbCap(cx, pts, wf, kl, tepiW, tanpaPangkalTepi) {
    var tot = 0, seg = [], k;
    for (k = 1; k < pts.length; k++) {
      var l = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
      seg.push(l); tot += l;
    }
    var step = 0.7, n = Math.max(2, Math.ceil(tot / step)), q, run, si, f, x, y, t, tw;
    cx.fillStyle = (kl === HB_GARIS || (typeof kl === 'string' && kl.indexOf('rgba(120,72,62') === 0)) ? '#b58878' : kl;
    for (q = 0; q <= n; q++) {
      t = q / n; run = t * tot; si = 0;
      while (si < seg.length - 1 && run > seg[si]) { run -= seg[si]; si++; }
      f = seg[si] ? Math.min(1, run / seg[si]) : 0;
      x = pts[si][0] + (pts[si + 1][0] - pts[si][0]) * f;
      y = pts[si][1] + (pts[si + 1][1] - pts[si][1]) * f;
      tw = (tanpaPangkalTepi && tepiW) ? (t < 0.14 ? 0 : t < 0.30 ? tepiW * ((t - 0.14) / 0.16) : tepiW) : (tepiW || 0);
      cx.beginPath(); cx.arc(x, y, Math.max(0.6, wf(t) / 2 + tw), 0, Math.PI * 2); cx.fill();
    }
  }
  function _hbSampelKurva(x0, y0, xm, ym, x1, y1) {
    var a = [], q;
    for (q = 0; q <= 16; q++) {
      var t = q / 16, u = 1 - t;
      a.push([u * u * x0 + 2 * u * t * xm + t * t * x1, u * u * y0 + 2 * u * t * ym + t * t * y1]);
    }
    return a;
  }
  function _hbLebarKaki(tb) {
    return function (t) {
      return tb * (1.26 - 0.56 * t + 0.14 * Math.exp(-Math.pow((t - 0.14) / 0.14, 2)) - 0.10 * Math.exp(-Math.pow((t - 0.47) / 0.07, 2)) + 0.18 * Math.exp(-Math.pow((t - 0.67) / 0.10, 2)) - 0.18 * Math.exp(-Math.pow((t - 0.92) / 0.06, 2)));
    };
  }
  function _hbLebarLengan(tb) {
    return function (t) {
      return tb * (1.10 - 0.36 * t + 0.08 * Math.exp(-Math.pow((t - 0.55) / 0.14, 2)) - 0.16 * Math.exp(-Math.pow((t - 0.91) / 0.06, 2)));
    };
  }
  function _hbKapsul(cx, x0, y0, x1, y1, kl, tebal, tepi) {
    cx.lineCap = 'round'; cx.lineJoin = 'round';
    if (tepi) {
      cx.strokeStyle = HB_GARIS; cx.lineWidth = tebal + 0.9;
      cx.beginPath(); cx.moveTo(x0, y0); cx.lineTo(x1, y1); cx.stroke();
    }
    cx.strokeStyle = kl; cx.lineWidth = tebal;
    cx.beginPath(); cx.moveTo(x0, y0); cx.lineTo(x1, y1); cx.stroke();
  }
  function _hbAliranLendir(cx, xAsal, yAsal, yDasar, t, sc) {
    /* Aliran lendir alami mengalir mulus dari portal ke dasar tanpa titik-titik loncat */
    var h = Math.max(4, yDasar - yAsal);
    var w = (1.6 + 0.35 * Math.sin(t / 460)) * sc;
    var gFlow = cx.createLinearGradient(xAsal, yAsal, xAsal, yDasar);
    gFlow.addColorStop(0, 'rgba(248,252,255,0.78)');
    gFlow.addColorStop(0.65, 'rgba(240,248,255,0.58)');
    gFlow.addColorStop(1, 'rgba(240,248,255,0.42)');
    cx.save();
    cx.fillStyle = gFlow;
    cx.beginPath();
    cx.moveTo(xAsal - w * 1.15, yAsal);
    cx.bezierCurveTo(xAsal - w * 0.45, yAsal + h * 0.35, xAsal - w * 0.55, yAsal + h * 0.72, xAsal - w * 1.6, yDasar);
    cx.lineTo(xAsal + w * 1.6, yDasar);
    cx.bezierCurveTo(xAsal + w * 0.55, yAsal + h * 0.72, xAsal + w * 0.45, yAsal + h * 0.35, xAsal + w * 1.15, yAsal);
    cx.closePath();
    cx.fill();
    /* Kilau lembut di tengah aliran */
    var kilauY = yAsal + h * (0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t / 520)));
    cx.fillStyle = 'rgba(255,255,255,0.72)';
    cx.beginPath(); cx.ellipse(xAsal - w * 0.15, kilauY, Math.max(0.45, w * 0.28), Math.max(1.2, h * 0.14), 0, 0, Math.PI * 2); cx.fill();
    cx.restore();
  }
  function _hbKapsulMasuk(cx, x0, y0, x1, y1, kl, klTujuan, tebal, tanpaPortal) {
    /* Batang kapsul masuk ke dalam celah portal (atau mulut bila tanpaPortal) + visual kondom/urat + kilau lendir */
    var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1;
    var ux = dx / L, uy = dy / L, nx = -uy, ny = ux, ang = Math.atan2(uy, ux);
    var mxK = (x0 + x1) * 0.5, myK = (y0 + y1) * 0.5;
    cx.save();
    if (!tanpaPortal) {
      /* Celah portal pipih pink lembut & menyatu alami */
      cx.fillStyle = 'rgba(244,114,162,0.45)';
      cx.beginPath(); cx.ellipse(x1, y1, 1.9, tebal * 0.78, ang, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = 'rgba(219,88,136,0.68)';
      cx.beginPath(); cx.ellipse(x1 + ux * 0.15, y1 + uy * 0.15, 1.35, tebal * 0.62, ang, 0, Math.PI * 2); cx.fill();
    }
    /* Batang kapsul tanpa ujung bulat di sisi masuk (lineCap='butt') sehingga tampak masuk ke dalam */
    cx.lineCap = 'butt';
    cx.strokeStyle = HB_GARIS; cx.lineWidth = tebal + 0.9;
    cx.beginPath(); cx.moveTo(x0, y0); cx.lineTo(x1 - ux * 0.2, y1 - uy * 0.2); cx.stroke();
    cx.strokeStyle = kl; cx.lineWidth = tebal;
    cx.beginPath(); cx.moveTo(x0, y0); cx.lineTo(x1 + ux * 0.5, y1 + uy * 0.5); cx.stroke();
    /* Pangkal di pihak cowok tetap membulat alami */
    cx.fillStyle = kl;
    cx.beginPath(); cx.arc(x0, y0, tebal * 0.5, 0, Math.PI * 2); cx.fill();

    if (_hbPakaiKondom) {
      /* Visual kondom lateks transparan membungkus batang + cincin gulungan di pangkal */
      cx.lineCap = 'butt';
      cx.strokeStyle = 'rgba(224,242,254,0.36)'; cx.lineWidth = tebal + 0.55;
      cx.beginPath(); cx.moveTo(x0 + ux * 0.8, y0 + uy * 0.8); cx.lineTo(x1 + ux * 0.4, y1 + uy * 0.4); cx.stroke();
      cx.lineCap = 'round';
      cx.strokeStyle = 'rgba(255,255,255,0.62)'; cx.lineWidth = Math.max(0.7, tebal * 0.16);
      cx.beginPath();
      cx.moveTo(x0 + ux * 1.4 - nx * (tebal * 0.26), y0 + uy * 1.4 - ny * (tebal * 0.26));
      cx.lineTo(x1 - ux * 0.6 - nx * (tebal * 0.24), y1 - uy * 0.6 - ny * (tebal * 0.24));
      cx.stroke();
      /* Cincin gulungan pangkal kondom */
      cx.fillStyle = 'rgba(241,245,249,0.90)';
      cx.strokeStyle = 'rgba(148,163,184,0.58)'; cx.lineWidth = 0.7;
      cx.beginPath();
      cx.ellipse(x0 + ux * 1.1, y0 + uy * 1.1, Math.max(0.75, tebal * 0.15), tebal * 0.56, ang, 0, Math.PI * 2);
      cx.fill(); cx.stroke();
    } else {
      /* Tanpa kondom: urat-urat halus alami di sepanjang batang kapsul */
      cx.lineCap = 'round';
      cx.strokeStyle = 'rgba(126,64,92,0.40)'; cx.lineWidth = Math.max(0.55, tebal * 0.10);
      cx.beginPath();
      cx.moveTo(x0 + ux * L * 0.12 + nx * (tebal * 0.18), y0 + uy * L * 0.12 + ny * (tebal * 0.18));
      cx.quadraticCurveTo(mxK - nx * (tebal * 0.10), myK - ny * (tebal * 0.10), x1 - ux * 0.9 + nx * (tebal * 0.14), y1 - uy * 0.9 + ny * (tebal * 0.14));
      cx.stroke();
      if (L > 6) {
        cx.strokeStyle = 'rgba(115,60,86,0.34)'; cx.lineWidth = Math.max(0.48, tebal * 0.085);
        cx.beginPath();
        cx.moveTo(x0 + ux * L * 0.26 - nx * (tebal * 0.20), y0 + uy * L * 0.26 - ny * (tebal * 0.20));
        cx.quadraticCurveTo(mxK + nx * (tebal * 0.08), myK + ny * (tebal * 0.08), x1 - ux * 1.1 - nx * (tebal * 0.15), y1 - uy * 1.1 - ny * (tebal * 0.15));
        cx.stroke();
      }
      if (tebal >= 5.5 && L > 10) {
        cx.strokeStyle = 'rgba(126,64,92,0.32)'; cx.lineWidth = Math.max(0.48, tebal * 0.075);
        cx.beginPath();
        cx.moveTo(mxK - nx * (tebal * 0.04), myK - ny * (tebal * 0.04));
        cx.quadraticCurveTo(mxK + ux * L * 0.18 - nx * (tebal * 0.24), myK + uy * L * 0.18 - ny * (tebal * 0.24), x1 - ux * 1.4 - nx * (tebal * 0.26), y1 - uy * 1.4 - ny * (tebal * 0.26));
        cx.stroke();
      }
    }

    /* Lendir basah berkilau di sepanjang batang kapsul, cincin pertemuan, & tetesan jatuh perlahan */
    cx.lineCap = 'round';
    cx.strokeStyle = 'rgba(240,248,255,0.68)'; cx.lineWidth = Math.max(1.0, tebal * 0.34);
    cx.beginPath();
    cx.moveTo(x0 + ux * L * 0.14 + nx * (tebal * 0.22), y0 + uy * L * 0.14 + ny * (tebal * 0.22));
    cx.lineTo(x1 - ux * 0.6 + nx * (tebal * 0.18), y1 - uy * 0.6 + ny * (tebal * 0.18));
    cx.stroke();
    cx.fillStyle = 'rgba(255,255,255,0.78)';
    cx.beginPath(); cx.ellipse(x0 + ux * L * 0.42 + nx * (tebal * 0.28), y0 + uy * L * 0.42 + ny * (tebal * 0.28), 1.6, 0.7, ang, 0, Math.PI * 2); cx.fill();
    cx.beginPath(); cx.ellipse(x1 - ux * 0.8 - nx * (tebal * 0.32), y1 - uy * 0.8 - ny * (tebal * 0.32), 1.4, 0.65, ang, 0, Math.PI * 2); cx.fill();
    if (!tanpaPortal) {
      /* Bagian dalam portal pink tertarik menyelimuti & menjepit batang kapsul di adegan live */
      var lenJepit = Math.min(L * 0.48, tebal * 1.45);
      if (lenJepit > 1.2) {
        var xJepit = x1 - ux * lenJepit, yJepit = y1 - uy * lenJepit;
        cx.fillStyle = 'rgba(244,114,168,0.68)';
        cx.beginPath();
        cx.moveTo(x1 + nx * (tebal * 0.56), y1 + ny * (tebal * 0.56));
        cx.lineTo(xJepit + nx * (tebal * 0.46), yJepit + ny * (tebal * 0.46));
        cx.lineTo(xJepit - nx * (tebal * 0.46), yJepit - ny * (tebal * 0.46));
        cx.lineTo(x1 - nx * (tebal * 0.56), y1 - ny * (tebal * 0.56));
        cx.closePath(); cx.fill();
        cx.fillStyle = 'rgba(249,168,212,0.88)';
        cx.beginPath(); cx.ellipse(xJepit, yJepit, Math.max(0.8, tebal * 0.20), tebal * 0.50, ang, 0, Math.PI * 2); cx.fill();
      }
      /* Lipatan bibir portal pipih pink lembut menutup ujung agar masuk mulus */
      cx.fillStyle = klTujuan || kl;
      cx.beginPath();
      cx.ellipse(x1 + ux * 1.5, y1 + uy * 1.5, 1.75, tebal * 0.72, ang, -Math.PI * 0.58, Math.PI * 0.58);
      cx.fill();
      cx.strokeStyle = 'rgba(219,88,136,0.58)'; cx.lineWidth = 1.15;
      cx.beginPath();
      cx.ellipse(x1 + ux * 0.15, y1 + uy * 0.15, 1.45, tebal * 0.62, ang, Math.PI * 0.52, Math.PI * 1.48);
      cx.stroke();
    }
    cx.restore();
  }
  function _hbGambarMakro(cx, fx, fy, fw, fh, angleRad, masukNorm, t, klCewek, klPria, mode, geserHex) {
    /* Bingkai makro: portal kokoh menyatu daging (pink), kapsul sangat besar di bingkai, isi portal ikut tertarik sedikit saat keluar */
    var sc = fw / 114;
    var cxM = fx + fw * 0.5, cyM = fy + fh * 0.5;
    var masukDalam = Math.max(0, Math.min(1, masukNorm != null ? masukNorm : (0.5 + 0.5 * Math.sin(t / 128))));
    var tarikKeluar = (1 - masukDalam) * 2.6 * sc;
    var swayY = (masukDalam - 0.5) * 0.8;
    var klCG = geserHex(klCewek, -16);
    var klPG = geserHex(klPria, -15);
    var tebalK = 28.0 * sc;
    var xPortalL = -11 * sc, yPortalL = 0;
    var xPriaL = xPortalL + (13.0 - masukDalam * 10.2) * sc, yPriaL = swayY * sc;
    var bukaR = tebalK * 0.51;
    var fr = Math.max(6, 9 * sc);

    cx.save();
    cx.beginPath();
    cx.moveTo(fx + fr, fy); cx.lineTo(fx + fw - fr, fy); cx.quadraticCurveTo(fx + fw, fy, fx + fw, fy + fr);
    cx.lineTo(fx + fw, fy + fh - fr); cx.quadraticCurveTo(fx + fw, fy + fh, fx + fw - fr, fy + fh);
    cx.lineTo(fx + fr, fy + fh); cx.quadraticCurveTo(fx, fy + fh, fx, fy + fh - fr);
    cx.lineTo(fx, fy + fr); cx.quadraticCurveTo(fx, fy, fx + fr, fy);
    cx.closePath();
    cx.fillStyle = '#1e293b'; cx.fill();
    cx.strokeStyle = 'rgba(244,114,182,0.52)'; cx.lineWidth = Math.max(1.0, 1.4 * sc); cx.stroke();
    cx.clip();

    /* Gambar anatomi makro terorientasi sesuai gaya HB */
    cx.save();
    cx.translate(cxM, cyM);
    cx.rotate(angleRad || 0);
    var hw = fw * 0.68, hh = fh * 0.72;

    /* 1. Tubuh sebagian cewek di sisi kiri: panggul penuh & kokoh menyatu di sekitar portal (tanpa celah gelap di belakang portal) */
    cx.fillStyle = klCG;
    cx.beginPath();
    cx.moveTo(-hw, -hh);
    cx.lineTo(xPortalL + 18 * sc, -hh);
    cx.quadraticCurveTo(xPortalL + 10 * sc, -8 * sc, xPortalL - 1 * sc, -6 * sc);
    cx.lineTo(-hw, -10 * sc);
    cx.closePath(); cx.fill();

    cx.fillStyle = klCewek;
    cx.beginPath();
    cx.moveTo(-hw, -hh);
    cx.lineTo(xPortalL + 8 * sc, -hh);
    cx.quadraticCurveTo(xPortalL + 3.5 * sc, -bukaR - 5 * sc, xPortalL + 2.5 * sc, 0);
    cx.quadraticCurveTo(xPortalL + 3.5 * sc, bukaR + 5 * sc, xPortalL + 10 * sc, hh);
    cx.lineTo(-hw, hh);
    cx.closePath(); cx.fill();

    cx.fillStyle = klCewek;
    cx.strokeStyle = 'rgba(115,58,46,0.34)'; cx.lineWidth = Math.max(0.7, 1.0 * sc);
    cx.beginPath();
    cx.moveTo(-hw, 11 * sc);
    cx.quadraticCurveTo(xPortalL + 12 * sc, 9 * sc, xPortalL + 26 * sc, hh);
    cx.lineTo(-hw, hh);
    cx.closePath(); cx.fill(); cx.stroke();

    /* 2. Tubuh sebagian cowok di sisi kanan: paha jauh, pinggul/perut atletis, & paha dekat mengayun laju */
    cx.fillStyle = klPG;
    cx.beginPath();
    cx.moveTo(xPriaL + 2 * sc, yPriaL - 7 * sc);
    cx.quadraticCurveTo(xPriaL + 18 * sc, yPriaL - 19 * sc, hw, -hh);
    cx.lineTo(hw, hh);
    cx.lineTo(xPriaL + 4 * sc, yPriaL + 12 * sc);
    cx.closePath(); cx.fill();

    cx.fillStyle = klPria;
    cx.beginPath();
    cx.moveTo(xPriaL + 1 * sc, yPriaL - 6 * sc);
    cx.quadraticCurveTo(xPriaL + 6 * sc, yPriaL - 18 * sc, xPriaL + 24 * sc, -hh);
    cx.lineTo(hw, -hh);
    cx.lineTo(hw, hh);
    cx.lineTo(xPriaL + 18 * sc, hh);
    cx.quadraticCurveTo(xPriaL + 3 * sc, yPriaL + 11 * sc, xPriaL + 1 * sc, yPriaL + 5 * sc);
    cx.closePath(); cx.fill();
    /* Kontur otot pinggul & pangkal paha dekat cowok */
    cx.strokeStyle = 'rgba(115,58,46,0.28)'; cx.lineWidth = Math.max(0.65, 0.9 * sc);
    cx.beginPath();
    cx.moveTo(xPriaL + 5 * sc, yPriaL + 4 * sc);
    cx.quadraticCurveTo(xPriaL + 14 * sc, yPriaL + 10 * sc, xPriaL + 22 * sc, hh);
    cx.stroke();
    cx.beginPath();
    cx.moveTo(xPriaL + 6 * sc, yPriaL - 9 * sc);
    cx.quadraticCurveTo(xPriaL + 15 * sc, yPriaL - 13 * sc, xPriaL + 24 * sc, yPriaL - 18 * sc);
    cx.stroke();

    /* 3. Portal cewek tertanam kokoh di dalam daging panggul (tidak pernah mengambang/terlihat mau lepas) */
    cx.fillStyle = 'rgba(244,114,162,0.44)';
    cx.beginPath();
    cx.ellipse(xPortalL - 0.5 * sc, yPortalL, 3.2 * sc, bukaR + 3.2 * sc, 0, 0, Math.PI * 2);
    cx.fill();

    /* Bibir dalam pink lembut menyatu rapat */
    cx.fillStyle = 'rgba(244,114,168,0.84)';
    cx.beginPath();
    cx.ellipse(xPortalL - 0.2 * sc, yPortalL, 2.4 * sc, bukaR + 1.4 * sc, 0, 0, Math.PI * 2);
    cx.fill();

    /* Rongga dalam pink tua lembut */
    cx.fillStyle = 'rgba(190,68,118,0.88)';
    cx.beginPath(); cx.ellipse(xPortalL, yPortalL, 1.8 * sc, bukaR * 0.94, 0, 0, Math.PI * 2); cx.fill();

    /* 4. Kapsul sangat besar & padat masuk sampai mentok */
    _hbKapsulMasuk(cx, xPriaL, yPriaL, xPortalL, yPortalL, klPria, klCewek, tebalK);

    /* Saat ditarik keluar, kulit pink dalam ikut tertarik menyelimuti hingga setengah batang kapsul */
    var lenK = Math.max(0, xPriaL - xPortalL);
    var pTarik = Math.max(0, 1 - masukDalam);
    if (pTarik > 0.08 && lenK > 1.2 * sc) {
      var xSelimut = xPortalL + lenK * (0.16 + 0.38 * pTarik);
      var yMidS = (yPortalL + yPriaL) * 0.5;
      cx.fillStyle = 'rgba(244,114,168,0.64)';
      cx.beginPath();
      cx.moveTo(xPortalL - 0.8 * sc, yPortalL - bukaR * 0.96);
      cx.quadraticCurveTo((xPortalL + xSelimut) * 0.55, yMidS - bukaR * 0.92, xSelimut, yMidS - bukaR * 0.72);
      cx.quadraticCurveTo(xSelimut + 1.6 * sc, yMidS, xSelimut, yMidS + bukaR * 0.72);
      cx.quadraticCurveTo((xPortalL + xSelimut) * 0.55, yMidS + bukaR * 0.92, xPortalL - 0.8 * sc, yPortalL + bukaR * 0.96);
      cx.closePath(); cx.fill();
      /* Lipatan tepi pink lembut atas-bawah memeluk rapat kapsul */
      cx.fillStyle = 'rgba(249,168,212,0.88)';
      cx.beginPath();
      cx.moveTo(xPortalL - 0.6 * sc, yPortalL - bukaR * 1.02);
      cx.quadraticCurveTo((xPortalL + xSelimut) * 0.55, yMidS - bukaR * 0.98, xSelimut + 0.6 * sc, yMidS - bukaR * 0.78);
      cx.quadraticCurveTo(xSelimut - 0.5 * sc, yMidS - bukaR * 0.64, xPortalL - 0.6 * sc, yPortalL - bukaR * 0.74);
      cx.closePath(); cx.fill();
      cx.beginPath();
      cx.moveTo(xPortalL - 0.6 * sc, yPortalL + bukaR * 1.02);
      cx.quadraticCurveTo((xPortalL + xSelimut) * 0.55, yMidS + bukaR * 0.98, xSelimut + 0.6 * sc, yMidS + bukaR * 0.78);
      cx.quadraticCurveTo(xSelimut - 0.5 * sc, yMidS + bukaR * 0.64, xPortalL - 0.6 * sc, yPortalL + bukaR * 0.74);
      cx.closePath(); cx.fill();
    }

    /* Benang lendir elastis menempel di bibir portal & batang kapsul */
    cx.strokeStyle = 'rgba(240,248,255,0.74)'; cx.lineWidth = Math.max(0.7, 1.05 * sc); cx.lineCap = 'round';
    cx.beginPath();
    cx.moveTo(xPortalL + 0.8 * sc, yPortalL - bukaR * 0.72);
    cx.quadraticCurveTo((xPortalL + xPriaL) * 0.5, yPortalL - bukaR * 0.95, xPriaL - 1.2 * sc, yPriaL - tebalK * 0.42);
    cx.stroke();
    cx.beginPath();
    cx.moveTo(xPortalL + 0.8 * sc, yPortalL + bukaR * 0.74);
    cx.quadraticCurveTo((xPortalL + xPriaL) * 0.5, yPortalL + bukaR * 1.08, xPriaL - 1.2 * sc, yPriaL + tebalK * 0.44);
    cx.stroke();
    cx.restore();

    /* 5. Aliran lendir natural keluar dari portal mengalir ke dasar bingkai */
    var cosA = Math.cos(angleRad || 0), sinA = Math.sin(angleRad || 0);
    var pScrX = cxM + xPortalL * cosA - yPortalL * sinA;
    var pScrY = cyM + xPortalL * sinA + yPortalL * cosA;
    _hbAliranLendir(cx, pScrX + 1.5 * sc, pScrY + 4.0 * sc, fy + fh - 3.2 * sc, t, sc);
    cx.fillStyle = 'rgba(240,248,255,0.58)';
    cx.beginPath(); cx.ellipse(pScrX + 2.0 * sc, fy + fh - 3.2 * sc, 9.0 * sc, 2.1 * sc, 0, 0, Math.PI * 2); cx.fill();
    cx.fillStyle = 'rgba(255,255,255,0.76)';
    cx.beginPath(); cx.ellipse(pScrX + 1.2 * sc, fy + fh - 3.5 * sc, 4.4 * sc, 0.95 * sc, -0.04, 0, Math.PI * 2); cx.fill();
    cx.restore();
  }
  function _hbGambarMakroOralPortal(cx, fx, fy, fw, fh, masukNorm, t, klCewek, klPria, geserHex) {
    /* Bingkai makro hisap & jilat portal sinkron dengan adegan + aliran lendir natural */
    var sc = fw / 114;
    var cxM = fx + fw * 0.5, cyM = fy + fh * 0.5;
    var majuJ = Math.max(0, Math.min(1, masukNorm != null ? masukNorm : (0.5 + 0.5 * Math.sin(t / 118))));
    var lidahY = Math.sin(t / 92) * 3.8 * sc;
    var klCG = geserHex(klCewek, -16), klPG = geserHex(klPria, -15);
    var xP = cxM - 10 * sc, yP = cyM;
    var xMlt = xP + (8.0 - majuJ * 2.5) * sc, yMlt = cyM + (majuJ - 0.5) * 1.6 * sc;
    var fr = Math.max(6, 9 * sc);

    cx.save();
    cx.beginPath();
    cx.moveTo(fx + fr, fy); cx.lineTo(fx + fw - fr, fy); cx.quadraticCurveTo(fx + fw, fy, fx + fw, fy + fr);
    cx.lineTo(fx + fw, fy + fh - fr); cx.quadraticCurveTo(fx + fw, fy + fh, fx + fw - fr, fy + fh);
    cx.lineTo(fx + fr, fy + fh); cx.quadraticCurveTo(fx, fy + fh, fx, fy + fh - fr);
    cx.lineTo(fx, fy + fr); cx.quadraticCurveTo(fx, fy, fx + fr, fy);
    cx.closePath();
    cx.fillStyle = '#1e293b'; cx.fill();
    cx.strokeStyle = 'rgba(244,114,182,0.55)'; cx.lineWidth = Math.max(1.0, 1.4 * sc); cx.stroke();
    cx.clip();

    /* Pangkal paha & panggul cewek penuh di kiri menyatu kokoh di sekitar portal */
    cx.fillStyle = klCG;
    cx.beginPath();
    cx.moveTo(fx - 4, fy - 4); cx.lineTo(xP + 16 * sc, fy - 4);
    cx.quadraticCurveTo(xP + 8 * sc, yP - 8 * sc, xP - 2 * sc, yP - 6 * sc);
    cx.lineTo(fx - 4, yP - 10 * sc); cx.closePath(); cx.fill();
    cx.fillStyle = klCewek;
    cx.beginPath();
    cx.moveTo(fx - 4, fy - 4); cx.lineTo(xP + 8 * sc, fy - 4);
    cx.quadraticCurveTo(xP + 3.5 * sc, yP - 12 * sc, xP + 2.5 * sc, yP);
    cx.quadraticCurveTo(xP + 3.5 * sc, yP + 12 * sc, xP + 10 * sc, fy + fh + 4);
    cx.lineTo(fx - 4, fy + fh + 4); cx.closePath(); cx.fill();
    cx.fillStyle = klCewek; cx.strokeStyle = 'rgba(115,58,46,0.34)'; cx.lineWidth = Math.max(0.7, 1.0 * sc);
    cx.beginPath();
    cx.moveTo(fx - 4, yP + 11 * sc); cx.quadraticCurveTo(xP + 12 * sc, yP + 9 * sc, xP + 26 * sc, fy + fh + 4);
    cx.lineTo(fx - 4, fy + fh + 4); cx.closePath(); cx.fill(); cx.stroke();

    /* Portal pink tertanam kokoh menyatu daging */
    var bukaJ = 7.6 * sc;
    cx.fillStyle = 'rgba(244,114,162,0.45)';
    cx.beginPath(); cx.ellipse(xP - 0.5 * sc, yP, 3.2 * sc, bukaJ + 3.0 * sc, 0, 0, Math.PI * 2); cx.fill();
    cx.fillStyle = 'rgba(244,114,168,0.84)';
    cx.beginPath(); cx.ellipse(xP - 0.2 * sc, yP, 2.4 * sc, bukaJ + 1.4 * sc, 0, 0, Math.PI * 2); cx.fill();
    cx.fillStyle = 'rgba(190,68,118,0.88)';
    cx.beginPath(); cx.ellipse(xP, yP, 1.8 * sc, bukaJ * 0.88, 0, 0, Math.PI * 2); cx.fill();

    /* Lidah manusia lebar, pendek & tebal menjilat lembut ke atas (bukan lidah ular runcing) */
    var jilatSweep = (t % 1200) / 1200;
    var lidahY = (0.55 - jilatSweep * 1.15) * 5.2 * sc;
    cx.fillStyle = '#fb7185'; cx.strokeStyle = 'rgba(219,39,119,0.42)'; cx.lineWidth = Math.max(0.6, 0.85 * sc);
    cx.beginPath();
    cx.ellipse((xP + xMlt) * 0.5, yP + lidahY, 4.6 * sc, 4.1 * sc, -0.15, 0, Math.PI * 2);
    cx.fill(); cx.stroke();
    cx.strokeStyle = 'rgba(219,39,119,0.28)'; cx.lineWidth = Math.max(0.5, 0.7 * sc);
    cx.beginPath();
    cx.moveTo(xP + 1.2 * sc, yP + lidahY); cx.lineTo(xMlt - 0.8 * sc, yP + lidahY + 0.4 * sc);
    cx.stroke();
    cx.fillStyle = 'rgba(255,240,245,0.62)';
    cx.beginPath(); cx.ellipse((xP + xMlt) * 0.5, yP + lidahY - 1.3 * sc, 2.2 * sc, 0.9 * sc, -0.1, 0, Math.PI * 2); cx.fill();

    /* Bibir & rahang bawah pria di sisi kanan menghisap */
    cx.fillStyle = klPG;
    cx.beginPath(); cx.ellipse(xMlt + 16 * sc, yMlt + 2 * sc, 18 * sc, 20 * sc, 0, 0, Math.PI * 2); cx.fill();
    cx.fillStyle = klPria;
    cx.beginPath();
    cx.moveTo(xMlt + 2 * sc, yMlt - 16 * sc);
    cx.quadraticCurveTo(xMlt + 18 * sc, yMlt - 18 * sc, fx + fw + 6, fy - 4);
    cx.lineTo(fx + fw + 6, fy + fh + 4);
    cx.quadraticCurveTo(xMlt + 10 * sc, yMlt + 18 * sc, xMlt + 2 * sc, yMlt + 11 * sc);
    cx.quadraticCurveTo(xMlt - 2 * sc, yMlt + 4 * sc, xMlt, yMlt);
    cx.quadraticCurveTo(xMlt - 2 * sc, yMlt - 5 * sc, xMlt + 2 * sc, yMlt - 16 * sc);
    cx.closePath(); cx.fill();
    cx.fillStyle = 'rgba(190,82,88,0.75)';
    cx.beginPath(); cx.ellipse(xMlt + 0.5 * sc, yMlt - 4.8 * sc, 2.8 * sc, 2.2 * sc, -0.2, 0, Math.PI * 2); cx.fill();
    cx.beginPath(); cx.ellipse(xMlt + 0.6 * sc, yMlt + 4.8 * sc, 2.8 * sc, 2.2 * sc, 0.2, 0, Math.PI * 2); cx.fill();

    /* Aliran lendir natural dari portal ke dasar bingkai */
    _hbAliranLendir(cx, xP + 1.5 * sc, yP + 4.5 * sc, fy + fh - 3.2 * sc, t, sc);
    cx.fillStyle = 'rgba(240,248,255,0.62)';
    cx.beginPath(); cx.ellipse(xP + 2 * sc, fy + fh - 3.2 * sc, 8.6 * sc, 2.0 * sc, 0, 0, Math.PI * 2); cx.fill();
    cx.restore();
  }
  function _hbGambarMakroEmut(cx, fx, fy, fw, fh, masukNorm, t, klCewek, klPria, geserHex) {
    /* Bingkai makro istri mengemut kapsul sangat besar: murni mulut & profil wajah istri (tanpa gambar portal di mulut) */
    var sc = fw / 114;
    var cxM = fx + fw * 0.5, cyM = fy + fh * 0.5;
    var masukE = Math.max(0, Math.min(1, masukNorm != null ? masukNorm : (0.5 + 0.5 * Math.sin(t / 132))));
    var xPangkal = cxM - 24 * sc, yPangkal = cyM + 6 * sc;
    var xMulut = cxM + (2 - masukE * 9.5) * sc, yMulut = cyM + 2 * sc + masukE * 1.4 * sc;
    var klCG = geserHex(klCewek, -16), klPG = geserHex(klPria, -15);
    var tebalK = 26.0 * sc;
    var fr = Math.max(6, 9 * sc);

    cx.save();
    cx.beginPath();
    cx.moveTo(fx + fr, fy); cx.lineTo(fx + fw - fr, fy); cx.quadraticCurveTo(fx + fw, fy, fx + fw, fy + fr);
    cx.lineTo(fx + fw, fy + fh - fr); cx.quadraticCurveTo(fx + fw, fy + fh, fx + fw - fr, fy + fh);
    cx.lineTo(fx + fr, fy + fh); cx.quadraticCurveTo(fx, fy + fh, fx, fy + fh - fr);
    cx.lineTo(fx, fy + fr); cx.quadraticCurveTo(fx, fy, fx + fr, fy);
    cx.closePath();
    cx.fillStyle = '#1e293b'; cx.fill();
    cx.strokeStyle = 'rgba(244,114,182,0.55)'; cx.lineWidth = Math.max(1.0, 1.4 * sc); cx.stroke();
    cx.clip();

    /* Pangkal panggul pria di kiri */
    cx.fillStyle = klPG;
    cx.beginPath(); cx.ellipse(xPangkal - 8 * sc, yPangkal + 4 * sc, 18 * sc, 22 * sc, -0.1, 0, Math.PI * 2); cx.fill();
    cx.fillStyle = klPria;
    cx.beginPath();
    cx.moveTo(fx - 4, fy - 4);
    cx.quadraticCurveTo(xPangkal + 2 * sc, yPangkal - 14 * sc, xPangkal + 2 * sc, yPangkal + 6 * sc);
    cx.quadraticCurveTo(xPangkal + 4 * sc, fy + fh + 4, fx - 4, fy + fh + 4);
    cx.closePath(); cx.fill();

    /* Kapsul besar + kondom/urat langsung masuk ke mulut (tanpa portal!) */
    _hbKapsulMasuk(cx, xPangkal, yPangkal, xMulut, yMulut, klPria, klCewek, tebalK, true);

    /* Lidah tebal di bawah batang kapsul saat masuk mulut */
    cx.fillStyle = '#fb7185';
    cx.beginPath(); cx.ellipse(xMulut - 1.5 * sc, yMulut + tebalK * 0.36, 4.8 * sc, 2.8 * sc, -0.08, 0, Math.PI * 2); cx.fill();

    /* Profil wajah istri yang jelas di kanan: dahi, hidung di atas batang kapsul, pipi, dagu */
    cx.fillStyle = klCG;
    cx.beginPath(); cx.ellipse(xMulut + 22 * sc, yMulut - 2 * sc, 22 * sc, 24 * sc, 0, 0, Math.PI * 2); cx.fill();
    cx.fillStyle = klCewek;
    cx.beginPath();
    cx.moveTo(xMulut + 12 * sc, fy - 4);
    cx.lineTo(fx + fw + 6, fy - 4); cx.lineTo(fx + fw + 6, fy + fh + 4);
    cx.lineTo(xMulut + 14 * sc, fy + fh + 4);
    cx.quadraticCurveTo(xMulut + 4 * sc, yMulut + 16 * sc, xMulut + 2 * sc, yMulut + tebalK * 0.44);
    cx.quadraticCurveTo(xMulut + 6 * sc, yMulut, xMulut + 2 * sc, yMulut - tebalK * 0.44);
    cx.quadraticCurveTo(xMulut - 3.5 * sc, yMulut - tebalK * 0.65, xMulut + 3.0 * sc, yMulut - tebalK * 0.78);
    cx.quadraticCurveTo(xMulut + 6 * sc, yMulut - 18 * sc, xMulut + 12 * sc, fy - 4);
    cx.closePath(); cx.fill();

    /* Mata terpejam & rambut istri di atas */
    cx.strokeStyle = 'rgba(88,48,38,0.75)'; cx.lineWidth = Math.max(0.8, 1.2 * sc); cx.lineCap = 'round';
    cx.beginPath(); cx.arc(xMulut + 13 * sc, yMulut - 15 * sc, 3.8 * sc, 0.2, Math.PI - 0.2); cx.stroke();
    cx.fillStyle = '#3f2a22';
    cx.beginPath();
    cx.moveTo(xMulut + 10 * sc, fy - 4);
    cx.quadraticCurveTo(xMulut + 22 * sc, yMulut - 18 * sc, fx + fw + 6, yMulut - 4 * sc);
    cx.lineTo(fx + fw + 6, fy - 4);
    cx.closePath(); cx.fill();

    /* Bibir pink penuh memeluk rapat kapsul besar */
    cx.fillStyle = 'rgba(244,114,168,0.94)';
    cx.beginPath(); cx.ellipse(xMulut + 0.5 * sc, yMulut - tebalK * 0.42, 4.2 * sc, 3.0 * sc, -0.18, 0, Math.PI * 2); cx.fill();
    cx.beginPath(); cx.ellipse(xMulut + 0.8 * sc, yMulut + tebalK * 0.40, 4.2 * sc, 3.0 * sc, 0.14, 0, Math.PI * 2); cx.fill();
    cx.fillStyle = 'rgba(255,240,245,0.65)';
    cx.beginPath(); cx.ellipse(xMulut + 0.2 * sc, yMulut - tebalK * 0.46, 1.8 * sc, 0.8 * sc, -0.15, 0, Math.PI * 2); cx.fill();

    /* Aliran lendir & saliva natural dari sudut bibir ke dasar bingkai */
    _hbAliranLendir(cx, xMulut - 2 * sc, yMulut + tebalK * 0.46, fy + fh - 3.2 * sc, t, sc);
    cx.fillStyle = 'rgba(240,248,255,0.60)';
    cx.beginPath(); cx.ellipse(xMulut - 1.5 * sc, fy + fh - 3.2 * sc, 9.0 * sc, 2.0 * sc, 0, 0, Math.PI * 2); cx.fill();
    cx.restore();
  }
  function _hbGambarTangan(cx, x1, y1, ang, kl, tebal, tepi) {
    /* Telapak tangan & jemari alami menyatu mulus dengan lengan (tanpa garis pembatas pergelangan / sarung tangan) */
    var L = Math.max(4.4, tebal * 1.25), W = Math.max(1.3, tebal * 0.38);
    cx.save();
    cx.translate(x1, y1);
    cx.rotate(ang);
    cx.beginPath();
    cx.moveTo(-W * 0.4, -W * 0.72);
    cx.lineTo(L * 0.52, -W * 0.90);
    cx.quadraticCurveTo(L * 0.96, -W * 0.75, L, -W * 0.12);
    cx.quadraticCurveTo(L * 1.02, W * 0.35, L * 0.78, W * 0.62);
    cx.quadraticCurveTo(L * 0.35, W * 0.85, -W * 0.4, W * 0.68);
    cx.closePath();
    if (tepi) { cx.strokeStyle = '#b58878'; cx.lineWidth = 1.3; cx.stroke(); }
    cx.fillStyle = kl; cx.fill();
    cx.beginPath(); cx.arc(0, 0, W * 0.78, 0, Math.PI * 2); cx.fill();
    cx.restore();
  }
  function _hbGambarTelapakKaki(cx, pts, kl, tebal, tepi, sudutOff) {
    /* Tumit & telapak kaki manusia menyatu mulus dengan pergelangan kaki, tumit ringkas tidak kepanjangan */
    if (!pts || pts.length < 2) return;
    var p0 = pts[pts.length - 2], p1 = pts[pts.length - 1];
    var ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]);
    var angKaki = ang + (sudutOff != null ? sudutOff : -0.75);
    var L = Math.max(4.6, tebal * 0.72), W = Math.max(1.6, tebal * 0.25);
    cx.save();
    cx.translate(p1[0], p1[1]);
    cx.rotate(angKaki);
    cx.beginPath();
    cx.moveTo(-W * 0.42, -W * 0.65);
    cx.quadraticCurveTo(L * 0.45, -W * 0.88, L * 0.88, -W * 0.42);
    cx.quadraticCurveTo(L * 1.04, 0, L * 0.86, W * 0.48);
    cx.quadraticCurveTo(L * 0.35, W * 0.78, -W * 0.48, W * 0.65);
    cx.closePath();
    if (tepi) { cx.strokeStyle = '#b58878'; cx.lineWidth = 1.3; cx.stroke(); }
    cx.fillStyle = kl; cx.fill();
    cx.beginPath(); cx.arc(0, 0, W * 0.78, 0, Math.PI * 2); cx.fill();
    cx.restore();
  }
  function _hbKurva(cx, x0, y0, xm, ym, x1, y1, kl, tebal, tepi) {
    var pts = _hbSampelKurva(x0, y0, xm, ym, x1, y1), kaki = tebal >= 5.5, wf = kaki ? _hbLebarKaki(tebal) : _hbLebarLengan(tebal);
    if (kl === HB_GARIS) { _hbCap(cx, pts, wf, HB_GARIS, 0.8); return; }
    if (tepi) _hbCap(cx, pts, wf, HB_GARIS, 0.8);
    _hbCap(cx, pts, wf, kl, 0);
    if (!kaki) {
      _hbGambarTangan(cx, x1, y1, Math.atan2(y1 - ym, x1 - xm), kl, tebal, tepi);
    }
  }
  function _hbTulangKaki(cx, pts, kl, tebal, tepiColor, tanpaPangkalTepi, sudutKaki) {
    var kaki = tebal >= 5.5, wf = kaki ? _hbLebarKaki(tebal) : _hbLebarLengan(tebal);
    if (tepiColor) { _hbCap(cx, pts, wf, tepiColor, 0.8, tanpaPangkalTepi); }
    if (kl !== HB_GARIS) {
      _hbCap(cx, pts, wf, kl, 0, tanpaPangkalTepi);
      if (kaki) {
        _hbGambarTelapakKaki(cx, pts, kl, tebal, !!tepiColor, sudutKaki);
      } else if (pts && pts.length >= 2) {
        var pa = pts[pts.length - 2], pb = pts[pts.length - 1];
        _hbGambarTangan(cx, pb[0], pb[1], Math.atan2(pb[1] - pa[1], pb[0] - pa[0]), kl, tebal, !!tepiColor);
      }
    }
  }
  function _hbTubuhDanKaki(cx, kl, gambarTepianFn, gambarIsiFn) {
    cx.lineCap = 'round'; cx.lineJoin = 'round';
    cx.strokeStyle = HB_GARIS; cx.lineWidth = 0.9;
    gambarTepianFn();
    _hbLintasan = 1; cx.save(); gambarIsiFn(); cx.restore();
    _hbLintasan = 2; cx.fillStyle = kl; gambarIsiFn(); _hbLintasan = 0;
  }
  function _hbBadanSamping(cx, hx, hy, sx, sy, kl, cewek, fs, skala, lengkung) {
    var dx = sx - hx, dy = sy - hy, L = Math.sqrt(dx * dx + dy * dy) || 1, tx = dx / L, ty = dy / L, nx = -ty * fs, ny = tx * fs, K = skala || 1;
    function gs(t, c, w) { var d = (t - c) / w; return Math.exp(-d * d); }
    function ec(t) { return t < 0 ? Math.sqrt(Math.max(0, 1 - Math.pow(t / 0.18, 2))) : t > 1 ? Math.sqrt(Math.max(0, 1 - Math.pow((t - 1) / 0.08, 2))) : 1; }
    function dpn(t) { return K * ec(t) * (cewek ? 2.1 + 4.1 * gs(t, 0.70, 0.16) + 1.1 * gs(t, 0.06, 0.20) + 0.3 * t : 3.25 + 2.45 * gs(t, 0.72, 0.16) + 0.85 * gs(t, 0.08, 0.15) + 0.45 * gs(t, 0.42, 0.16)); }
    function blk(t) { return K * ec(t) * (cewek ? 2.2 + 3.4 * gs(t, 0.04, 0.24) + 0.9 * gs(t, 0.84, 0.16) : 3.15 + 1.45 * gs(t, 0.07, 0.15) + 2.15 * gs(t, 0.76, 0.18)); }
    var n = 30, k, t, bend, px, py, a = [], b = [];
    for (k = 0; k <= n; k++) {
      t = -0.18 + 1.26 * k / n;
      bend = (lengkung && t > 0 && t < 1) ? Math.sin(Math.PI * t) * lengkung : 0;
      px = hx + tx * t * L + nx * bend;
      py = hy + ty * t * L + ny * bend;
      a.push([px - nx * blk(t), py - ny * blk(t)]);
      b.push([px + nx * dpn(t), py + ny * dpn(t)]);
    }
    cx.beginPath(); cx.moveTo(a[0][0], a[0][1]);
    for (k = 1; k <= n; k++) cx.lineTo(a[k][0], a[k][1]);
    for (k = n; k >= 0; k--) cx.lineTo(b[k][0], b[k][1]);
    cx.closePath();
    if (_hbLintasan === 1) { cx.strokeStyle = '#b58878'; cx.lineWidth = 2.0; cx.lineJoin = 'round'; cx.stroke(); return; }
    cx.fillStyle = kl; cx.fill();
    cx.save();
    cx.clip();
    var mxB = (hx + sx) * 0.5, myB = (hy + sy) * 0.5;
    var grSh = cx.createLinearGradient(mxB - nx * 6.5 * K, myB - ny * 6.5 * K, mxB + nx * 6.5 * K, myB + ny * 6.5 * K);
    grSh.addColorStop(0, 'rgba(110,55,40,0.16)');
    grSh.addColorStop(0.55, 'rgba(255,245,238,0)');
    grSh.addColorStop(0.92, 'rgba(255,248,242,0.15)');
    cx.fillStyle = grSh;
    cx.fillRect(Math.min(hx, sx) - 24, Math.min(hy, sy) - 24, Math.abs(sx - hx) + 48, Math.abs(sy - hy) + 48);
    if (cewek) {
      var bxD = hx + tx * 0.61 * L + nx * ((lengkung ? Math.sin(Math.PI * 0.61) * lengkung : 0) + 1.8 * K);
      var byD = hy + ty * 0.61 * L + ny * ((lengkung ? Math.sin(Math.PI * 0.61) * lengkung : 0) + 1.8 * K);
      cx.strokeStyle = 'rgba(128,66,52,0.22)'; cx.lineWidth = Math.max(0.8, 1.05 * K); cx.lineCap = 'round';
      cx.beginPath();
      cx.moveTo(bxD - tx * 1.4 * K, byD - ty * 1.4 * K);
      cx.quadraticCurveTo(bxD + nx * 2.8 * K, byD + ny * 2.8 * K, bxD + tx * 1.6 * K + nx * 4.4 * K, byD + ty * 1.6 * K + ny * 4.4 * K);
      cx.stroke();
    } else {
      var pxM = hx + tx * 0.65 * L + nx * ((lengkung ? Math.sin(Math.PI * 0.65) * lengkung : 0) + 1.4 * K);
      var pyM = hy + ty * 0.65 * L + ny * ((lengkung ? Math.sin(Math.PI * 0.65) * lengkung : 0) + 1.4 * K);
      cx.strokeStyle = 'rgba(115,62,48,0.22)'; cx.lineWidth = Math.max(0.85, 1.05 * K); cx.lineCap = 'round';
      cx.beginPath();
      cx.moveTo(pxM - tx * 1.1 * K, pyM - ty * 1.1 * K);
      cx.lineTo(pxM + nx * 3.8 * K, pyM + ny * 3.8 * K);
      cx.stroke();
      /* Garis perut & pinggang atletis pria */
      var abX = hx + tx * 0.36 * L + nx * ((lengkung ? Math.sin(Math.PI * 0.36) * lengkung : 0) + 1.4 * K);
      var abY = hy + ty * 0.36 * L + ny * ((lengkung ? Math.sin(Math.PI * 0.36) * lengkung : 0) + 1.4 * K);
      cx.strokeStyle = 'rgba(115,62,48,0.16)'; cx.lineWidth = Math.max(0.7, 0.9 * K);
      cx.beginPath();
      cx.moveTo(abX - tx * 2.2 * K, abY - ty * 2.2 * K);
      cx.quadraticCurveTo(abX + nx * 1.2 * K, abY + ny * 1.2 * K, abX + tx * 2.2 * K, abY + ty * 2.2 * K);
      cx.stroke();
    }
    cx.restore();
  }
  function _hbEks(t, fase) {
    var f = fase || 0;
    var s1 = Math.sin(t / 640 + f);
    return {
      merem: s1 > -0.72,
      ekspresi: 'netral',
      ronaHb: 0,
      tanpaLeher: true,
      t: t
    };
  }
  function _hbKepala(cx, gambarKepalaPotret, xBahu, yBahu, xKep, yKep, r, p, rot, eks, kl, skalaX, dirHadap) {
    /* Leher tersambung solid masuk ke pangkal kepala + clip bersih di garis bahu agar rambut tidak menjuntai kaku menutupi tubuh */
    var dxL = xKep - xBahu, dyL = yKep - yBahu, lenL = Math.hypot(dxL, dyL) || 1;
    var masukX = xKep - (dxL / lenL) * (r * 0.25), masukY = yKep - (dyL / lenL) * (r * 0.25);
    var dH = dirHadap || (rot >= 0 ? 1 : -1);
    _hbKapsul(cx, xBahu, yBahu, masukX, masukY, kl, 5.0, true);
    cx.save();
    cx.translate(xKep, yKep);
    cx.transform(skalaX || 0.84, dH * 0.10, 0, 1, dH * 1.0, 0);
    gambarKepalaPotret(0, 0, r, p.gender, p.tp, Object.assign({ rot: rot, usia: p.usia, batasBawah: r * 1.05 }, eks));
    cx.restore();
  }
  function _hbLendir(cx, x, yKasur, t, faseOff) {
    var f = 0.90 + 0.10 * Math.sin((t / 520) + (faseOff || 0));
    cx.save();
    _hbAliranLendir(cx, x - 0.5, yKasur - 7.5, yKasur, t + (faseOff || 0) * 400, 0.72);
    cx.fillStyle = 'rgba(240,248,255,0.52)';
    cx.beginPath(); cx.ellipse(x, yKasur, 7.6 * f, 2.2 * f, 0, 0, Math.PI * 2); cx.fill();
    cx.fillStyle = 'rgba(255,255,255,0.72)';
    cx.beginPath(); cx.ellipse(x - 1.4, yKasur - 0.3, 3.8 * f, 1.0 * f, -0.05, 0, Math.PI * 2); cx.fill();
    cx.beginPath(); cx.ellipse(x + 5.8, yKasur + 0.7, 1.6, 0.65, 0.1, 0, Math.PI * 2); cx.fill();
    cx.restore();
  }
  function _hbKasurDiagonal(cx, xKasur, yKas) {
    /* Kasur perspektif 3/4 diagonal yang menutup penuh tapak kasur ruangan (xKasur..xKasur+196) tanpa menyisakan tepi kasur lama */
    var x0 = xKasur + 4, y0 = yKas - 10;
    var x1 = xKasur + 190, y1 = yKas - 8;
    var x2 = xKasur + 200, y2 = yKas + 15;
    var x3 = xKasur + 12, y3 = yKas + 15;
    cx.save();
    /* Bayangan lantai bawah kasur diagonal */
    cx.fillStyle = 'rgba(15,23,42,0.16)';
    cx.beginPath(); cx.moveTo(x3 - 2, y3 + 18); cx.lineTo(x2 + 2, y2 + 18); cx.lineTo(x2 + 2, y2 + 23); cx.lineTo(x3 - 2, y3 + 23); cx.closePath(); cx.fill();
    /* Sandaran kepala miring 3/4 (menutup penuh sandaran kepala ruangan) */
    cx.fillStyle = '#5c4028';
    cx.beginPath(); cx.moveTo(xKasur - 1, yKas - 45); cx.lineTo(x3 + 1, y3 - 34); cx.lineTo(x3 + 1, y3 + 19); cx.lineTo(xKasur - 1, yKas + 34); cx.closePath(); cx.fill();
    /* Rangka kayu depan miring */
    cx.fillStyle = '#5c4028';
    cx.beginPath(); cx.moveTo(x3, y3 + 4); cx.lineTo(x2, y2 + 4); cx.lineTo(x2, y2 + 19); cx.lineTo(x3, y3 + 19); cx.closePath(); cx.fill();
    /* Sisi depan kasur 2.5D (abu gelap) */
    cx.fillStyle = '#334155';
    cx.beginPath(); cx.moveTo(x3, y3 - 5); cx.lineTo(x2, y2 - 5); cx.lineTo(x2, y2 + 5); cx.lineTo(x3, y3 + 5); cx.closePath(); cx.fill();
    /* Permukaan atas kasur & sprei diagonal (abu gelap) */
    cx.fillStyle = '#475569';
    cx.beginPath(); cx.moveTo(x0, y0); cx.lineTo(x1, y1); cx.lineTo(x2, y2 - 5); cx.lineTo(x3, y3 - 5); cx.closePath(); cx.fill();
    cx.fillStyle = 'rgba(30,41,59,0.55)';
    cx.beginPath(); cx.moveTo(x0 + 42, y0 + 0.5); cx.lineTo(x1, y1); cx.lineTo(x2, y2 - 5); cx.lineTo(x3 + 42, y3 - 5); cx.closePath(); cx.fill();
    /* Bantal miring diagonal di sudut kiri (abu gelap) */
    cx.fillStyle = '#64748b'; cx.strokeStyle = 'rgba(30,41,59,0.55)'; cx.lineWidth = 1;
    cx.beginPath();
    cx.moveTo(x0 + 6, y0 + 2); cx.lineTo(x0 + 34, y0 + 2); cx.lineTo(x3 + 32, y3 - 7); cx.lineTo(x3 + 4, y3 - 7);
    cx.closePath(); cx.fill(); cx.stroke();
    cx.restore();
  }

  function gambarHbTubuhDiRanjang(cx, xKasur, yBantal, t, pBawah, pAtas, gaya, opsi) {
    var ctx = g.KK_ADEGAN_HB_CTX;
    if (!ctx || !cx) return;
    _hbWaktu = t || 0;
    var dt = _hbLastT ? Math.min(60, Math.max(0, _hbWaktu - _hbLastT)) : 16;
    _hbLastT = _hbWaktu;
    opsi = opsi || {};
    _hbPakaiKondom = !!(opsi.pakaiKondom != null ? opsi.pakaiKondom : (g.S && g.S.hbRun && g.S.hbRun.pakaiKondom));
    var isLongHb = (g.S && g.S.hbRun) ? !!g.S.hbRun.isLong : true;
    /* Akumulator fase mulus & stabil: pada 45m semua gaya stabil cepat tanpa jeda; pada 2j ada variasi stabil */
    _hbFase.cepat45 += dt / 105;
    _hbFase.var2j += dt / (205 + 65 * Math.sin(_hbWaktu / 1380));
    _hbFase.doggy += dt / 86;
    var cycA = (_hbWaktu % 12000) / 12000;
    var perCa = !isLongHb ? 88 : (cycA < 0.38 ? 88 : cycA < 0.72 ? 118 : (88 + ((cycA - 0.72) / 0.28) * 97));
    _hbFase.cewekAtas += dt / perCa;
    var cycD = (_hbWaktu % 9000) / 9000;
    var wCepatD = !isLongHb ? 1 : (cycD < 0.45 ? 0 : cycD < 0.55 ? (0.5 - 0.5 * Math.cos(Math.PI * (cycD - 0.45) / 0.10)) : cycD < 0.80 ? 1 : cycD < 0.90 ? (0.5 + 0.5 * Math.cos(Math.PI * (cycD - 0.80) / 0.10)) : 0);
    _hbFase.duduk += dt / (!isLongHb ? 105 : (95 * wCepatD + 125 * (1 - wCepatD)));
    var faseDinamis = isLongHb ? _hbFase.var2j : _hbFase.cepat45;
    var ritme = Math.sin(faseDinamis);
    var ritmeAmp = isLongHb ? (0.76 + 0.32 * Math.sin(_hbWaktu / 1050)) : 1.0;
    var geserHex = ctx.geserHex, gambarKepalaPotret = ctx.gambarKepalaPotret;
    var klBawah = (pBawah.tp && pBawah.tp.kulitHex) || '#f6d5c3';
    var klAtas = (pAtas.tp && pAtas.tp.kulitHex) || '#f1c7b2';
    var klBawahJauh = geserHex(klBawah, -14);
    var klAtasJauh = geserHex(klAtas, -14);
    var yKas = yBantal + 12;
    var cwkBawah = pBawah.gender === 'cewek';
    var eB = _hbEks(t, 0.2), eA = _hbEks(t, 1.4);
    var _makroAng = 0.08, _makroMasuk = (1 + ritme) * 0.5;
    cx.save();
    /* Kamera close-up agar detail wajah, anatomi, kapsul, & lendir tampak lebih jelas */
    var zPivotX = xKasur + 68, zPivotY = yKas - 10;
    var zSkala = (!opsi.tanpaSelimut && gaya !== 'berdiri_angkat') ? 1.28 : 1.18;
    cx.translate(zPivotX, zPivotY);
    cx.scale(zSkala, zSkala);
    cx.translate(-zPivotX, -zPivotY);

    if (!opsi.tanpaSelimut && gaya !== 'berdiri_angkat') {
      _hbKasurDiagonal(cx, xKasur, yKas);
    }

    if (gaya === 'duduk_peluk') {
      /* DUDUK BERPELUKAN (Diagonal 3/4): tempo stabil tanpa jeda/fluktuasi, wajah cowok di layer belakang kepala cewek */
      var ritmeD = Math.sin(_hbFase.duduk);
      var ayunMajuD = (!isLongHb ? -1.4 : -1.6 * wCepatD) + ritmeD * 3.3;
      var xD = xKasur + 48, yD = yKas + 3;
      var xPingCwoD = xD - ayunMajuD * 0.22;
      var xAD = xD + 14 + ayunMajuD;
      var yPingD = yD - 7 + (0.75 * wCepatD + Math.abs(ritmeD) * 0.45 * (1 - wCepatD));
      var xBahuAD = xD + 10;
      var yBahuD = yD - 33;

      /* Lapisan terjauh: kaki jauh cewek & tangan jauh cowok di belakang badan */
      _hbKurva(cx, xD, yD - 25, xD + 8, yD - 24, xAD + 3, yBahuD + 12, klBawahJauh, 3.3, true);
      _hbTubuhDanKaki(cx, klAtas, function () {
        _hbTulangKaki(cx, [[xAD - 2, yPingD], [xD + 8, yD - 5], [xD + 20, yD - 1]], HB_GARIS, 5.8, HB_GARIS);
      }, function () {
        _hbTulangKaki(cx, [[xAD - 2, yPingD], [xD + 8, yD - 5], [xD + 20, yD - 1]], klAtasJauh, 5.6);
      });

      /* Lapisan tengah: tubuh, kedua kaki, & kepala cowok (berada di belakang layer kepala cewek) */
      _hbTubuhDanKaki(cx, klBawah, function () {
        _hbTulangKaki(cx, [[xPingCwoD + 2, yD - 2], [xD + 24, yD - 4], [xD + 46, yD + 1]], HB_GARIS, 7.2, HB_GARIS);
        _hbTulangKaki(cx, [[xPingCwoD + 3, yD + 2], [xD + 26, yD + 4], [xD + 48, yD + 9]], HB_GARIS, 7.6, HB_GARIS);
      }, function () {
        _hbTulangKaki(cx, [[xPingCwoD + 2, yD - 2], [xD + 24, yD - 4], [xD + 46, yD + 1]], klBawahJauh, 7.0);
        _hbBadanSamping(cx, xPingCwoD, yD - 2, xD - 2, yD - 34, klBawah, pBawah.gender !== 'cowok', 1, 1.38);
        _hbTulangKaki(cx, [[xPingCwoD + 3, yD + 2], [xD + 26, yD + 4], [xD + 48, yD + 9]], klBawah, 7.4);
      });
      _hbKepala(cx, gambarKepalaPotret, xD - 2, yD - 33, xD - 1, yD - 45, 10.6, pBawah, 0.14, eB, klBawah, 0.70, 1);

      /* Tubuh atas cewek menempel erat di dada cowok sementara pinggulnya mengayun maju-mundur */
      _hbTubuhDanKaki(cx, klAtas, function () {
        _hbBadanSamping(cx, xAD, yPingD, xBahuAD, yBahuD, klAtas, pAtas.gender !== 'cowok', -1, 1.40);
      }, function () {
        _hbBadanSamping(cx, xAD, yPingD, xBahuAD, yBahuD, klAtas, pAtas.gender !== 'cowok', -1, 1.40);
      });

      /* Kapsul tampak jelas keluar-masuk di celah sudut pangkuan */
      _hbKapsulMasuk(cx, xPingCwoD + 4, yD - 3, xAD - 2, yPingD + 1.5, klBawah, klAtas, 3.5);
      _makroAng = Math.atan2((yD - 3) - (yPingD + 1.5), (xPingCwoD + 4) - (xAD - 2));
      _makroMasuk = (1 - ritmeD) * 0.5;

      /* Lapisan terdekat: kaki dekat & kepala cewek di depan layer wajah cowok */
      _hbTubuhDanKaki(cx, klAtas, function () {
        _hbTulangKaki(cx, [[xAD + 2, yPingD + 2], [xD + 8, yD + 4], [xD + 26, yD + 9]], HB_GARIS, 6.8, HB_GARIS, true);
      }, function () {
        _hbTulangKaki(cx, [[xAD + 2, yPingD + 2], [xD + 8, yD + 4], [xD + 26, yD + 9]], klAtas, 6.8, false, true);
      });
      _hbKepala(cx, gambarKepalaPotret, xBahuAD, yBahuD + 1, xBahuAD - 1, yBahuD - 11, 10.4, pAtas, -0.18, eA, klAtas, 0.70, -1);
      _hbLendir(cx, xD + 14, yKas + 7, t, 0.15);
      _hbKurva(cx, xD - 1, yD - 24, xD + 6, yD - 20, xAD + 1, yPingD - 2, klBawah, 3.8, true);
      _hbKurva(cx, xBahuAD - 1, yBahuD + 3, xD + 3, yD - 33, xD - 3, yD - 35, klAtas, 3.6, true);
    } else if (gaya === 'doggy') {
      /* DOGGY STYLE (Diagonal 3/4): tempo cepat konstan tanpa jeda, tubuh cewek ikut sedikit terayun berlawanan */
      var ritmeDoggy = Math.sin(_hbFase.doggy);
      var dorongD = ritmeDoggy * 4.2;
      var ayunCwk = -dorongD * 0.28;
      var ayunYCwk = Math.abs(ritmeDoggy) * 1.1;
      var xCwk = xKasur + 62 + ayunCwk, yPingCwk = yKas - 13 + ayunYCwk * 0.6;
      var xBahuCwkD = xKasur + 96 + ayunCwk * 0.75, yBahuCwkD = yKas - 15 + ayunYCwk;
      _hbTulangKaki(cx, [[xBahuCwkD - 2, yBahuCwkD + 1], [xKasur + 92, yKas - 4], [xKasur + 99, yKas - 2]], klBawahJauh, 3.4, HB_GARIS, true);
      _hbTubuhDanKaki(cx, klBawah, function () {
        _hbTulangKaki(cx, [[xCwk - 2, yPingCwk - 2], [xKasur + 54, yKas - 3], [xKasur + 36, yKas - 2]], HB_GARIS, 6.4, HB_GARIS);
      }, function () {
        _hbTulangKaki(cx, [[xCwk - 2, yPingCwk - 2], [xKasur + 54, yKas - 3], [xKasur + 36, yKas - 2]], klBawahJauh, 6.4);
        _hbBadanSamping(cx, xCwk, yPingCwk - 1, xBahuCwkD, yBahuCwkD, klBawah, pBawah.gender !== 'cowok', 1, 1.32, 2.0);
      });
      var cycMulutDoggy = (t % 5500) / 5500;
      var eksMulutDoggy = (cycMulutDoggy > 0.45 && cycMulutDoggy < 0.78) ? 'mesra' : 'netral';
      _hbTulangKaki(cx, [[xBahuCwkD + 2, yBahuCwkD + 2], [xKasur + 97, yKas + 3], [xKasur + 104, yKas + 5]], klBawah, 3.6, HB_GARIS, true);
      _hbKepala(cx, gambarKepalaPotret, xBahuCwkD - 1, yBahuCwkD - 1, xBahuCwkD + 7, yBahuCwkD - 9, 10.4, pBawah, 0.28 + Math.sin(_hbFase.doggy) * 0.04, Object.assign({}, eB, { merem: true, ekspresi: eksMulutDoggy }), klBawah, 0.74, 1);

      var xHipCwo = xKasur + 48 + dorongD * 0.72, yHipCwo = yKas - 12;
      var xBahuCwo = xKasur + 58 + dorongD * 0.22, yBahuCwo = yKas - 39;
      var xMasukD = xCwk - 1, yMasukD = yPingCwk - 1;
      _hbKurva(cx, xBahuCwo + 1, yBahuCwo + 4, xCwk - 5, yPingCwk - 11, xCwk + 1, yPingCwk - 4, klAtasJauh, 3.4, true);
      _hbTubuhDanKaki(cx, klAtas, function () {
        _hbTulangKaki(cx, [[xHipCwo - 2, yHipCwo], [xKasur + 38, yKas - 2], [xKasur + 20, yKas - 1]], HB_GARIS, 6.4, HB_GARIS);
        _hbTulangKaki(cx, [[xHipCwo + 1, yHipCwo + 3], [xKasur + 48, yKas + 6], [xKasur + 28, yKas + 8]], HB_GARIS, 7.2, HB_GARIS);
      }, function () {
        _hbTulangKaki(cx, [[xHipCwo - 2, yHipCwo], [xKasur + 38, yKas - 2], [xKasur + 20, yKas - 1]], klAtasJauh, 6.4);
        _hbKapsulMasuk(cx, xHipCwo + 3, yHipCwo - 0.5, xMasukD, yMasukD, klAtas, klBawah, 3.7);
        _makroAng = Math.atan2((yHipCwo - 0.5) - yMasukD, (xHipCwo + 3) - xMasukD);
        _makroMasuk = (1 + ritmeDoggy) * 0.5;
        _hbBadanSamping(cx, xHipCwo, yHipCwo + 1, xBahuCwo, yBahuCwo, klAtas, pAtas.gender !== 'cowok', 1, 1.32);
        _hbTulangKaki(cx, [[xHipCwo + 1, yHipCwo + 3], [xKasur + 48, yKas + 6], [xKasur + 28, yKas + 8]], klAtas, 7.2);
      });
      _hbTubuhDanKaki(cx, klBawah, function () {
        _hbTulangKaki(cx, [[xCwk + 3, yPingCwk + 1], [xKasur + 68, yKas + 6], [xKasur + 50, yKas + 8]], HB_GARIS, 8.6, HB_GARIS, true);
      }, function () {
        _hbTulangKaki(cx, [[xCwk + 3, yPingCwk + 1], [xKasur + 68, yKas + 6], [xKasur + 50, yKas + 8]], klBawah, 8.6, false, true);
      });
      _hbLendir(cx, xKasur + 58, yKas + 6, t, 0);
      _hbKepala(cx, gambarKepalaPotret, xBahuCwo, yBahuCwo + 1, xBahuCwo + 3, yBahuCwo - 11, 10.6, pAtas, 0.22, eA, klAtas, 0.70, 1);
      _hbKurva(cx, xBahuCwo + 2, yBahuCwo + 5, xCwk - 3, yPingCwk - 9, xCwk + 5, yPingCwk, klAtas, 3.9, true);
    } else if (gaya === 'berdiri_angkat') {
      /* BERDIRI / ANGKAT MESRA (Diagonal 3/4) */
      var gyAng = ritme * 3.4 * ritmeAmp;
      var xB = xKasur + 54, yB = yKas + 5;
      _hbTubuhDanKaki(cx, klBawah, function () {
        _hbKapsul(cx, xB - 5, yB - 8, xB - 7, yB + 2, HB_GARIS, 7.4);
        _hbKapsul(cx, xB + 5, yB - 6, xB + 5, yB + 8, HB_GARIS, 7.8);
      }, function () {
        _hbKapsul(cx, xB - 5, yB - 8, xB - 7, yB + 2, klBawahJauh, 6.8);
        _hbBadanSamping(cx, xB, yB - 6, xB, yB - 39, klBawah, pBawah.gender !== 'cowok', 1, 1.32);
        _hbKapsul(cx, xB + 5, yB - 6, xB + 5, yB + 8, klBawah, 7.0);
      });
      _hbKepala(cx, gambarKepalaPotret, xB, yB - 38, xB, yB - 50, 10.6, pBawah, 0.10, eB, klBawah, 0.70, 1);

      var xC = xB + 17, yPingC = yB - 14 + gyAng, yBahuC = yB - 38 + gyAng * 0.2;
      _hbTubuhDanKaki(cx, klAtas, function () {
        _hbKurva(cx, xC - 1, yPingC - 1, xB - 2, yB - 17, xB - 10, yB - 12, HB_GARIS, 6.4);
      }, function () {
        _hbKurva(cx, xC - 1, yPingC - 1, xB - 2, yB - 17, xB - 10, yB - 12, klAtasJauh, 5.8);
        _hbBadanSamping(cx, xC + 1, yPingC + 1, xC, yBahuC, klAtas, pAtas.gender !== 'cowok', -1, 1.28);
      });
      _hbKapsulMasuk(cx, xB + 4, yB - 13, xC - 2, yPingC + 1, klBawah, klAtas, 3.5);
      _makroAng = Math.atan2((yB - 13) - (yPingC + 1), (xB + 4) - (xC - 2));
      _makroMasuk = (1 + ritme) * 0.5;
      _hbTubuhDanKaki(cx, klAtas, function () {
        _hbKurva(cx, xC + 3, yPingC + 2, xB + 8, yB - 4, xB - 2, yB - 1, HB_GARIS, 7.0);
      }, function () {
        _hbKurva(cx, xC + 3, yPingC + 2, xB + 8, yB - 4, xB - 2, yB - 1, klAtas, 6.4);
      });
      _hbKepala(cx, gambarKepalaPotret, xC, yBahuC + 1, xC, yBahuC - 11, 10.3, pAtas, 0.06, eA, klAtas, 0.70, -1);
      _hbLendir(cx, xB + 6, yKas + 6, t, 0.35);
      _hbKurva(cx, xB + 4, yB - 28, xC + 2, yPingC - 2, xC + 6, yPingC + 1, klBawah, 4.0, true);
      _hbKurva(cx, xC - 2, yBahuC + 3, xB + 6, yB - 39, xB - 2, yB - 37, klAtas, 3.8, true);
    } else if (gaya === 'cewek_atas') {
      /* CEWEK DI ATAS (Diagonal 3/4): lebih agresif & tempo stabil pada 45m, pola stabil 3 fase pada 2j */
      var ampCA = !isLongHb ? 4.0 : (cycA < 0.38 ? 4.0 : cycA < 0.72 ? 3.7 : (3.9 * (1 - 0.50 * ((cycA - 0.72) / 0.28))));
      var ampMajuCA = !isLongHb ? 2.8 : (cycA < 0.38 ? 1.8 : cycA < 0.72 ? 3.2 : (2.4 * (1 - 0.45 * ((cycA - 0.72) / 0.28))));
      var gerakPinggul = Math.sin(_hbFase.cewekAtas) * ampCA;
      var gerakMajuA = Math.cos(_hbFase.cewekAtas) * ampMajuCA;
      var cxA = xKasur + 72;
      var xPingCwkA = cxA + gerakMajuA;
      var yPingCwoA = yKas + 2 - gerakPinggul * 0.25;
      var yPinggulCwk = yKas - 9 + gerakPinggul * 0.92;
      var xBahuCwk = cxA - 12 + gerakMajuA * 0.45;
      var yBahuCwk = yKas - 33 + gerakPinggul * 0.25;
      _hbTubuhDanKaki(cx, klAtas, function () {
        _hbTulangKaki(cx, [[xPingCwkA - 4, yPinggulCwk], [cxA - 17, yKas - 4], [cxA + 1, yKas - 2]], HB_GARIS, 7.0, HB_GARIS);
      }, function () {
        _hbTulangKaki(cx, [[xPingCwkA - 4, yPinggulCwk], [cxA - 17, yKas - 4], [cxA + 1, yKas - 2]], klAtasJauh, 7.0);
      });
      _hbTubuhDanKaki(cx, klBawah, function () {
        _hbTulangKaki(cx, [[cxA + 4, yPingCwoA], [cxA + 22, yKas + 4], [cxA + 38, yKas + 7]], HB_GARIS, 7.4, HB_GARIS);
      }, function () {
        _hbTulangKaki(cx, [[cxA + 4, yPingCwoA], [cxA + 22, yKas + 4], [cxA + 38, yKas + 7]], klBawah, 7.2);
        _hbBadanSamping(cx, cxA + 2, yPingCwoA, xKasur + 30, yKas - 3, klBawah, pBawah.gender !== 'cowok', 1, 1.24);
      });
      _hbKepala(cx, gambarKepalaPotret, xKasur + 30, yKas - 3, xKasur + 21, yKas - 12, 10.6, pBawah, -0.22, eB, klBawah, 0.72, 1);

      _hbTubuhDanKaki(cx, klAtas, function () {
        _hbBadanSamping(cx, xPingCwkA + 1, yPinggulCwk, xBahuCwk, yBahuCwk, klAtas, pAtas.gender !== 'cowok', -1, 1.44, -1.0);
      }, function () {
        _hbBadanSamping(cx, xPingCwkA + 1, yPinggulCwk, xBahuCwk, yBahuCwk, klAtas, pAtas.gender !== 'cowok', -1, 1.44, -1.0);
      });
      _hbKapsulMasuk(cx, cxA, yPingCwoA - 1, xPingCwkA, yPinggulCwk + 1.5, klBawah, klAtas, 3.7);
      _makroAng = Math.atan2((yPingCwoA - 1) - (yPinggulCwk + 1.5), cxA - xPingCwkA);
      _makroMasuk = (1 + Math.sin(_hbFase.cewekAtas)) * 0.5;
      cx.save();
      cx.strokeStyle = 'rgba(115,58,46,0.48)'; cx.lineWidth = 1.05; cx.lineCap = 'round';
      cx.beginPath(); cx.moveTo(xPingCwkA - 3.2, yPinggulCwk + 1.2); cx.quadraticCurveTo(xPingCwkA, yPinggulCwk + 3.4, xPingCwkA + 3.2, yPinggulCwk + 1.2); cx.stroke();
      cx.restore();
      _hbTubuhDanKaki(cx, klAtas, function () {
        _hbTulangKaki(cx, [[xPingCwkA + 6, yPinggulCwk + 1.5], [cxA + 9, yKas + 5], [cxA + 25, yKas + 7]], HB_GARIS, 8.0, HB_GARIS, true);
      }, function () {
        _hbTulangKaki(cx, [[xPingCwkA + 6, yPinggulCwk + 1.5], [cxA + 9, yKas + 5], [cxA + 25, yKas + 7]], klAtas, 8.0, false, true);
      });
      _hbKepala(cx, gambarKepalaPotret, xBahuCwk, yBahuCwk + 1, xBahuCwk - 2, yBahuCwk - 10, 10.4, pAtas, -0.28, eA, klAtas, 0.70, -1);
      _hbLendir(cx, cxA - 2, yKas + 6, t, 0.55);
      _hbTulangKaki(cx, [[xBahuCwk - 3, yBahuCwk + 2], [xBahuCwk - 12, yKas - 13], [xKasur + 40, yKas - 6]], klAtasJauh, 3.8, HB_GARIS, true);
      _hbTulangKaki(cx, [[xBahuCwk - 2, yBahuCwk + 3], [xBahuCwk - 8, yKas - 11], [xKasur + 44, yKas - 4]], klAtas, 4.0, HB_GARIS, true);
      /* Tangan cowok lurus santai di atas kasur samping tubuhnya */
      _hbKurva(cx, xKasur + 31, yKas - 2, xKasur + 42, yKas + 4, xKasur + 56, yKas + 6, klBawah, 3.5, true);
    } else if (gaya === 'berlutut') {
      /* BERLUTUT (Diagonal 3/4): dada/kepala cowok condong stabil dekat portal, hanya pinggul mengayun, kapsul masuk portal detil, kepala cewek baring samping */
      var ayunMajuK = -ritme * 3.8 * ritmeAmp;
      var xPingCwkK = xKasur + 58 - ayunMajuK * 0.26;
      var yPingCwkK = yKas + 2 - ritme * 1.0 * ritmeAmp;
      _hbTubuhDanKaki(cx, klBawah, function () {
        _hbTulangKaki(cx, [[xPingCwkK - 2, yPingCwkK - 2], [xKasur + 62, yKas - 25], [xKasur + 76, yKas - 16]], HB_GARIS, 6.8, HB_GARIS);
      }, function () {
        _hbTulangKaki(cx, [[xPingCwkK - 2, yPingCwkK - 2], [xKasur + 62, yKas - 25], [xKasur + 76, yKas - 16]], klBawahJauh, 6.8);
        _hbBadanSamping(cx, xPingCwkK, yPingCwkK, xKasur + 28, yKas - 2, klBawah, cwkBawah, 1, 1.16);
      });
      _hbKepala(cx, gambarKepalaPotret, xKasur + 28, yKas - 2, xKasur + 20, yKas - 10, 10.6, pBawah, -0.25, eB, klBawah, 0.76, 1);

      var xHipK = xKasur + 67 + ayunMajuK * 0.55, yHipK = yKas - 7;
      var xBahuK = xKasur + 66, yBahuK = yKas - 35;
      _hbTubuhDanKaki(cx, klAtas, function () {
        _hbTulangKaki(cx, [[xHipK - 1, yHipK + 1], [xKasur + 73, yKas + 2], [xKasur + 93, yKas + 2]], HB_GARIS, 6.8, HB_GARIS);
        _hbTulangKaki(cx, [[xHipK + 2, yHipK + 2], [xKasur + 78, yKas + 6], [xKasur + 98, yKas + 6]], HB_GARIS, 7.2, HB_GARIS);
      }, function () {
        _hbTulangKaki(cx, [[xHipK - 1, yHipK + 1], [xKasur + 73, yKas + 2], [xKasur + 93, yKas + 2]], klAtasJauh, 6.6, false, false, 0.65);
        _hbBadanSamping(cx, xHipK, yHipK, xBahuK, yBahuK, klAtas, pAtas.gender !== 'cowok', -1, 1.24, 1.4);
        _hbTulangKaki(cx, [[xHipK + 2, yHipK + 2], [xKasur + 78, yKas + 6], [xKasur + 98, yKas + 6]], klAtas, 7.0, false, false, 0.65);
      });
      _hbKepala(cx, gambarKepalaPotret, xBahuK, yBahuK + 1, xBahuK - 2, yBahuK - 11, 10.6, pAtas, -0.26, eA, klAtas, 0.70, -1);
      _hbKapsulMasuk(cx, xHipK - 2, yHipK + 3, xPingCwkK + 2, yPingCwkK, klAtas, klBawah, 3.6);
      _makroAng = Math.atan2((yHipK + 3) - yPingCwkK, (xHipK - 2) - (xPingCwkK + 2));
      _makroMasuk = (1 + ritme) * 0.5;
      _hbTubuhDanKaki(cx, klBawah, function () {
        _hbTulangKaki(cx, [[xPingCwkK + 1, yPingCwkK + 5], [xKasur + 74, yKas + 6], [xKasur + 90, yKas + 12]], HB_GARIS, 7.2, HB_GARIS, true);
      }, function () {
        _hbTulangKaki(cx, [[xPingCwkK + 1, yPingCwkK + 5], [xKasur + 74, yKas + 6], [xKasur + 90, yKas + 12]], klBawah, 7.2, false, true);
      });
      /* Tangan cewek rileks di kasur & tangan cowok memegang lutut dekat cewek (tanpa tangan pendek di belakang) */
      _hbKurva(cx, xKasur + 30, yKas - 2, xKasur + 43, yKas + 4, xKasur + 56, yKas + 6, klBawah, 3.5, true);
      _hbKurva(cx, xBahuK - 2, yBahuK + 4, xKasur + 71, yKas - 14, xKasur + 74, yKas + 4, klAtas, 3.5, true);
      _hbLendir(cx, xKasur + 68, yKas + 7, t, 0.62);
    } else if (gaya === 'jilat_portal') {
      /* HISAP & JILAT PORTAL: cewek berbaring terbuka, cowok merendah di antara paha menjilat & menghisap portal */
      var pCwkJ = pBawah.gender === 'cewek' ? pBawah : pAtas;
      var pCwoJ = pBawah.gender === 'cowok' ? pBawah : pAtas;
      var klCwkJ = (pCwkJ.tp && pCwkJ.tp.kulitHex) || klBawah;
      var klCwoJ = (pCwoJ.tp && pCwoJ.tp.kulitHex) || klAtas;
      var klCwkJG = geserHex(klCwkJ, -14), klCwoJG = geserHex(klCwoJ, -14);
      var ayunJ = Math.sin(t / 118) * 2.2;
      var xPingJ = xKasur + 57, yPingJ = yKas + 1;

      _hbTubuhDanKaki(cx, klCwkJ, function () {
        _hbTulangKaki(cx, [[xPingJ - 2, yPingJ - 2], [xKasur + 72, yKas - 24], [xKasur + 90, yKas - 4]], HB_GARIS, 7.0, HB_GARIS);
      }, function () {
        _hbTulangKaki(cx, [[xPingJ - 2, yPingJ - 2], [xKasur + 72, yKas - 24], [xKasur + 90, yKas - 4]], klCwkJG, 7.0);
        _hbBadanSamping(cx, xPingJ, yPingJ, xKasur + 27, yKas - 2, klCwkJ, true, 1, 1.18);
      });
      _hbKepala(cx, gambarKepalaPotret, xKasur + 27, yKas - 2, xKasur + 19, yKas - 10, 10.6, pCwkJ, -0.34, eB, klCwkJ, 0.76, 1);

      /* Portal pink cewek di celah paha */
      var xPortJ = xPingJ + 2, yPortJ = yPingJ + 0.5;
      cx.save();
      cx.fillStyle = 'rgba(244,114,168,0.68)';
      cx.beginPath(); cx.ellipse(xPortJ, yPortJ, 2.0, 4.0, 0.06, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = 'rgba(190,68,118,0.82)';
      cx.beginPath(); cx.ellipse(xPortJ + 0.3, yPortJ, 1.3, 2.8, 0.06, 0, Math.PI * 2); cx.fill();
      cx.restore();

      /* Cowok menunduk di antara paha menjilat & menghisap portal (kepala normal tanpa muncung + lidah lebar 5x) */
      var xHipCwoJ = xKasur + 96, yHipCwoJ = yKas - 1;
      var xBahuCwoJ = xKasur + 72 + ayunJ * 0.30, yBahuCwoJ = yKas - 4 + Math.abs(ayunJ) * 0.20;
      _hbTubuhDanKaki(cx, klCwoJ, function () {
        _hbTulangKaki(cx, [[xHipCwoJ - 1, yHipCwoJ - 1], [xKasur + 106, yKas + 3], [xKasur + 114, yKas + 5]], HB_GARIS, 6.8, HB_GARIS);
        _hbTulangKaki(cx, [[xHipCwoJ + 1, yHipCwoJ + 2], [xKasur + 108, yKas + 8], [xKasur + 116, yKas + 10]], HB_GARIS, 7.2, HB_GARIS);
      }, function () {
        _hbTulangKaki(cx, [[xHipCwoJ - 1, yHipCwoJ - 1], [xKasur + 106, yKas + 3], [xKasur + 114, yKas + 5]], klCwoJG, 6.8);
        _hbBadanSamping(cx, xHipCwoJ, yHipCwoJ, xBahuCwoJ, yBahuCwoJ, klCwoJ, false, 1, 1.24);
        _hbTulangKaki(cx, [[xHipCwoJ + 1, yHipCwoJ + 2], [xKasur + 108, yKas + 8], [xKasur + 116, yKas + 10]], klCwoJ, 7.2);
      });
      /* Lidah manusia 5x lebih lebar & lembut menyapu ke atas */
      var jLiveSw = (t % 1200) / 1200;
      var lLiveY = (0.5 - jLiveSw) * 2.4;
      cx.save();
      cx.fillStyle = '#fb7185';
      cx.beginPath(); cx.ellipse(xPortJ + 3.2, yPortJ + lLiveY, 3.8, 5.4, -0.08, 0, Math.PI * 2); cx.fill();
      cx.restore();
      _hbKepala(cx, gambarKepalaPotret, xBahuCwoJ, yBahuCwoJ, xKasur + 66 + ayunJ * 0.35, yKas - 10 + Math.abs(ayunJ) * 0.2, 10.2, pCwoJ, -0.22, eA, klCwoJ, 0.76, -1);
      _hbKurva(cx, xBahuCwoJ - 1, yBahuCwoJ + 2, xKasur + 65, yKas + 4, xKasur + 56, yKas - 3, klCwoJ, 3.4, true);

      /* Paha dekat cewek terbuka & tangan cewek menyentuh kepala/kasur */
      _hbTubuhDanKaki(cx, klCwkJ, function () {
        _hbTulangKaki(cx, [[xPingJ + 1, yPingJ + 5], [xKasur + 77, yKas + 7], [xKasur + 94, yKas + 13]], HB_GARIS, 7.2, HB_GARIS, true);
      }, function () {
        _hbTulangKaki(cx, [[xPingJ + 1, yPingJ + 5], [xKasur + 77, yKas + 7], [xKasur + 94, yKas + 13]], klCwkJ, 7.2, false, true);
      });
      _hbKurva(cx, xKasur + 29, yKas - 1, xKasur + 38, yKas + 5, xKasur + 46, yKas + 7, klCwkJ, 3.4, true);
      _hbLendir(cx, xPortJ + 3, yKas + 7, t, 0.25);
      _makroMasuk = (1 - Math.sin(t / 118)) * 0.5;
    } else if (gaya === 'emut_kapsul') {
      /* ISTRI MENGEMUT KAPSUL DENGAN MULUTNYA: cowok berbaring normal proporsional, istri berlutut normal dengan leher tegak alami */
      var pCwoE = pBawah.gender === 'cowok' ? pBawah : pAtas;
      var pCwkE = pBawah.gender === 'cewek' ? pBawah : pAtas;
      var klCwoE = (pCwoE.tp && pCwoE.tp.kulitHex) || klBawah;
      var klCwkE = (pCwkE.tp && pCwkE.tp.kulitHex) || klAtas;
      var klCwoEG = geserHex(klCwoE, -14), klCwkEG = geserHex(klCwkE, -14);
      var rEmut = Math.sin(t / 132);
      var masukE = (1 + rEmut) * 0.5;
      var xPingCwoE = xKasur + 56, yPingCwoE = yKas + 2;
      var xBahuCwoE = xKasur + 28, yBahuCwoE = yKas - 4;

      _hbTubuhDanKaki(cx, klCwoE, function () {
        _hbTulangKaki(cx, [[xPingCwoE + 1, yPingCwoE - 1], [xKasur + 78, yKas + 2], [xKasur + 98, yKas + 4]], HB_GARIS, 6.8, HB_GARIS);
        _hbTulangKaki(cx, [[xPingCwoE + 2, yPingCwoE + 2], [xKasur + 80, yKas + 7], [xKasur + 100, yKas + 10]], HB_GARIS, 7.2, HB_GARIS);
      }, function () {
        _hbTulangKaki(cx, [[xPingCwoE + 1, yPingCwoE - 1], [xKasur + 78, yKas + 2], [xKasur + 98, yKas + 4]], klCwoEG, 6.8);
        _hbBadanSamping(cx, xPingCwoE, yPingCwoE, xBahuCwoE, yBahuCwoE, klCwoE, false, 1, 1.18);
        _hbTulangKaki(cx, [[xPingCwoE + 2, yPingCwoE + 2], [xKasur + 80, yKas + 7], [xKasur + 100, yKas + 10]], klCwoE, 7.2);
      });
      _hbKepala(cx, gambarKepalaPotret, xBahuCwoE, yBahuCwoE, xKasur + 20, yKas - 12, 10.6, pCwoE, -0.32, eB, klCwoE, 0.76, 1);
      _hbKurva(cx, xBahuCwoE + 2, yBahuCwoE + 2, xKasur + 40, yKas + 4, xKasur + 50, yKas + 6, klCwoE, 3.4, true);

      /* Istri berlutut normal dengan leher & kepala tegak alami di atas bahu (tanpa patah leher) */
      var xHipCwkE = xKasur + 90, yHipCwkE = yKas - 3;
      var xBahuCwkE = xKasur + 72 - masukE * 1.6, yBahuCwkE = yKas - 19 + masukE * 1.2;
      var xKepE = xBahuCwkE - 5, yKepE = yBahuCwkE - 9;
      var xMulutE = xKepE - 4.5, yMulutE = yKepE + 4.0;

      /* Kapsul proporsional masuk ke mulut istri (tanpa portal, dengan bibir pink di mulut) */
      _hbKapsulMasuk(cx, xPingCwoE - 1, yPingCwoE - 1, xMulutE, yMulutE, klCwoE, klCwkE, 4.2, true);
      cx.save();
      cx.fillStyle = 'rgba(244,114,168,0.88)';
      cx.beginPath(); cx.ellipse(xMulutE, yMulutE, 1.5, 2.2, -0.2, 0, Math.PI * 2); cx.fill();
      cx.restore();
      _makroMasuk = masukE;

      _hbTubuhDanKaki(cx, klCwkE, function () {
        _hbTulangKaki(cx, [[xHipCwkE, yHipCwkE], [xKasur + 98, yKas + 4], [xKasur + 110, yKas + 6]], HB_GARIS, 6.8, HB_GARIS);
      }, function () {
        _hbTulangKaki(cx, [[xHipCwkE, yHipCwkE], [xKasur + 98, yKas + 4], [xKasur + 110, yKas + 6]], klCwkEG, 6.8);
        _hbBadanSamping(cx, xHipCwkE, yHipCwkE, xBahuCwkE, yBahuCwkE, klCwkE, true, -1, 1.22);
      });
      _hbKepala(cx, gambarKepalaPotret, xBahuCwkE, yBahuCwkE, xKepE, yKepE, 10.2, pCwkE, -0.26, eA, klCwkE, 0.72, -1);
      /* Tangan istri menggenggam lembut pangkal kapsul */
      _hbKurva(cx, xBahuCwkE - 1, yBahuCwkE + 4, xKasur + 65, yKas - 10, xPingCwoE + 2, yPingCwoE - 1, klCwkE, 3.4, true);
      _hbLendir(cx, xPingCwoE + 6, yKas + 7, t, 0.38);
    } else if (gaya === 'close_up') {
      /* CLOSE-UP KAPSUL & PORTAL: bingkai makro utama di tengah dengan tubuh cowok & cewek parsial, kapsul 3x lebih besar mentok di portal, & aliran lendir natural */
      var klCwkCU = pBawah.gender === 'cewek' ? klBawah : (pAtas.gender === 'cewek' ? klAtas : klBawah);
      var klCwoCU = pBawah.gender === 'cowok' ? klBawah : (pAtas.gender === 'cowok' ? klAtas : klAtas);
      _hbGambarMakro(cx, xKasur + 13, yKas - 40, 114, 60, 0.06, (1 + ritme) * 0.5, t, klCwkCU, klCwoCU, 'normal', geserHex);
    } else {
      /* ROMANTIS (Normal, Diagonal 3/4): kapsul proporsional tidak kepanjangan, kedua kaki cowok tampak + belahan pantat alami */
      var ayunMajuN = -ritme * 3.4 * ritmeAmp;
      var ayunCwkR = -ayunMajuN * 0.30;
      var xPingCwkR = xKasur + 58 + ayunCwkR;
      var yPingCwkR = yKas + 2;
      _hbTubuhDanKaki(cx, klBawah, function () {
        _hbTulangKaki(cx, [[xPingCwkR - 2, yPingCwkR - 2], [xKasur + 74, yKas - 24], [xKasur + 94, yKas - 3]], HB_GARIS, 7.0, HB_GARIS);
      }, function () {
        _hbTulangKaki(cx, [[xPingCwkR - 2, yPingCwkR - 2], [xKasur + 74, yKas - 24], [xKasur + 94, yKas - 3]], klBawahJauh, 7.0);
        _hbBadanSamping(cx, xPingCwkR, yPingCwkR, xKasur + 28, yKas - 2, klBawah, cwkBawah, 1, 1.16);
      });
      _hbKepala(cx, gambarKepalaPotret, xKasur + 28, yKas - 2, xKasur + 20, yKas - 10, 10.6, pBawah, -0.34, eB, klBawah, 0.76, 1);

      var xBahuAtas = xKasur + 30 + ayunMajuN * 0.14;
      var yBahuAtas = yKas - 10;
      var xPingAtas = xKasur + 69 + ayunMajuN * 0.50;
      var yPingAtas = yKas;
      _hbTubuhDanKaki(cx, klAtas, function () {
        _hbTulangKaki(cx, [[xPingAtas - 1, yPingAtas - 2], [xKasur + 84 + ayunMajuN * 0.2, yKas - 3], [xKasur + 104, yKas + 2]], HB_GARIS, 6.8, HB_GARIS);
        _hbTulangKaki(cx, [[xPingAtas - 1, yPingAtas], [xKasur + 86 + ayunMajuN * 0.2, yKas + 4], [xKasur + 106, yKas + 9]], HB_GARIS, 7.4, HB_GARIS);
      }, function () {
        _hbTulangKaki(cx, [[xPingAtas - 1, yPingAtas - 2], [xKasur + 84 + ayunMajuN * 0.2, yKas - 3], [xKasur + 104, yKas + 2]], klAtasJauh, 6.8);
        _hbBadanSamping(cx, xPingAtas, yPingAtas, xBahuAtas, yBahuAtas, klAtas, pAtas.gender !== 'cowok', -1, 1.24, -1.2);
        _hbTulangKaki(cx, [[xPingAtas - 1, yPingAtas], [xKasur + 86 + ayunMajuN * 0.2, yKas + 4], [xKasur + 106, yKas + 9]], klAtas, 7.4, false, true);
      });
      /* Belahan pantat cowok membulat alami (bukan ujung lancip) */
      cx.save();
      cx.strokeStyle = 'rgba(115,58,46,0.48)'; cx.lineWidth = 1.1; cx.lineCap = 'round';
      cx.beginPath(); cx.arc(xPingAtas - 1.5, yPingAtas - 1.5, 3.2, -0.4, 1.3); cx.stroke();
      cx.restore();
      _hbKepala(cx, gambarKepalaPotret, xBahuAtas, yBahuAtas, xBahuAtas - 5, yBahuAtas - 9, 10.6, pAtas, -0.28, eA, klAtas, 0.76, -1);
      _hbTulangKaki(cx, [[xBahuAtas + 1, yBahuAtas + 2], [xKasur + 38, yKas + 4], [xKasur + 31, yKas + 6]], klAtas, 3.6, HB_GARIS, true);
      /* Tangan cewek merebah santai di atas kasur (tidak menutupi wajah maupun portal) */
      _hbKurva(cx, xKasur + 29, yKas - 1, xKasur + 36, yKas + 5, xKasur + 43, yKas + 7, klBawah, 3.4, true);
      _hbKapsulMasuk(cx, xPingAtas - 2, yPingAtas + 1, xPingCwkR + 2, yPingCwkR, klAtas, klBawah, 3.6);
      _makroAng = Math.atan2((yPingAtas + 1) - yPingCwkR, (xPingAtas - 2) - (xPingCwkR + 2));
      _makroMasuk = (1 + ritme) * 0.5;
      _hbTubuhDanKaki(cx, klBawah, function () {
        _hbTulangKaki(cx, [[xPingCwkR + 1, yPingCwkR + 6], [xKasur + 80, yKas + 7], [xKasur + 100, yKas + 12]], HB_GARIS, 7.2, HB_GARIS, true);
      }, function () {
        _hbTulangKaki(cx, [[xPingCwkR + 1, yPingCwkR + 6], [xKasur + 80, yKas + 7], [xKasur + 100, yKas + 12]], klBawah, 7.2, false, true);
      });
      _hbLendir(cx, xKasur + 72, yKas + 7, t, 0.72);
    }

    var exListR = Array.isArray(opsi.extraPartners) ? opsi.extraPartners : [];
    var exPos = [
      { x: xKasur + 24, y: yKas - 4, dir: 1, rotK: 0.42, badanDx: -10, badanDy: -16, vitalX: xKasur + 36, vitalY: yKas - 10 },
      { x: xKasur + 84, y: yKas + 1, dir: -1, rotK: -0.36, badanDx: 10, badanDy: -18, vitalX: xKasur + 70, vitalY: yKas - 4 },
      { x: xKasur + 38, y: yKas - 11, dir: 1, rotK: 0.28, badanDx: -8, badanDy: -20, vitalX: xKasur + 50, vitalY: yKas - 12 },
      { x: xKasur + 96, y: yKas + 4, dir: -1, rotK: -0.30, badanDx: 10, badanDy: -16, vitalX: xKasur + 80, vitalY: yKas + 1 }
    ];
    exListR.slice(0, 4).forEach(function (ep, ei) {
      var psE = exPos[ei], klE = (ep.tp && ep.tp.kulitHex) || '#f4cbb8';
      var ayE = Math.sin(t / 155 + ei * 1.4) * 2.6;
      var eEx = _hbEks(t, 2.1 + ei);
      var bxE = psE.x + psE.badanDx + ayE * psE.dir * 0.6;
      var byE = psE.y + psE.badanDy + Math.abs(ayE) * 0.3;
      _hbTubuhDanKaki(cx, klE, function () {
        _hbKapsul(cx, bxE, byE + 18, psE.x + psE.dir * 10, psE.y + 5, HB_GARIS, 6.2);
        _hbKapsul(cx, bxE + psE.dir * 3, byE + 2, psE.vitalX, psE.vitalY, HB_GARIS, 9.2);
      }, function () {
        _hbKapsul(cx, bxE, byE + 18, psE.x + psE.dir * 10, psE.y + 5, klE, 5.4);
        _hbKapsul(cx, bxE + psE.dir * 3, byE + 2, psE.vitalX, psE.vitalY, klE, 8.2);
        _hbKapsul(cx, bxE, byE - 2, bxE + psE.dir * 3, byE - 8, klE, 5.2);
      });
      gambarKepalaPotret(bxE + psE.dir * 4 + ayE * psE.dir * 0.4, byE - 12, 9.6, ep.g || 'cewek', ep.tp, Object.assign({ rot: psE.rotK, usia: ep.usia || 23 }, eEx));
      _hbKurva(cx, bxE + psE.dir * 2, byE + 1, (bxE + psE.vitalX) * 0.5, byE + 4, psE.vitalX, psE.vitalY - 3, klE, 3.8, true);
    });

    if (!opsi.tanpaSelimut && gaya !== 'duduk_peluk' && gaya !== 'berdiri_angkat' && gaya !== 'doggy' && gaya !== 'close_up') {
      cx.fillStyle = 'rgba(51,65,85,0.95)';
      cx.beginPath();
      cx.moveTo(xKasur + 124, yKas - 1);
      cx.quadraticCurveTo(xKasur + 138, yKas - 3, xKasur + 150, yKas + 2);
      cx.lineTo(xKasur + 150, yKas + 14);
      cx.lineTo(xKasur + 122, yKas + 14);
      cx.closePath(); cx.fill();
    }

    cx.fillStyle = '#fb7185'; cx.font = '800 13px "Baloo 2", system-ui, sans-serif'; cx.textAlign = 'center';
    cx.fillText('♥', xKasur + 42, yBantal - 28 - ((t / 60) % 12));
    cx.fillText('♥', xKasur + 68, yBantal - 34 - (((t + 300) / 70) % 12));
    cx.restore();
  }

  g.KK_ADEGAN_HB = { gambarHbTubuhDiRanjang: gambarHbTubuhDiRanjang };
})(window);
