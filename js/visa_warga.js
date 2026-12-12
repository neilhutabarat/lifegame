/* visa_warga.js — Visa tinggal, syarat pindah negara & kewarganegaraan (P563).
   - Pindah domisili ke luar negeri wajib: E-Paspor RI aktif + visa tinggal yang sudah SIAP.
   - Visa tinggal diajukan (biaya & lama tunggu sesuai tingkat negara), lalu menunggu sampai selesai.
   - Kewarganegaraan: wajib sudah tinggal >= 5 tahun di negara itu dengan visa siap; biaya & tunggu lebih lama.
     Saat selesai, paspor RI dicabut (paspor negara baru harus diurus sendiri).
   - Negara "maju" lebih mahal & lama; negara lain lebih murah & cepat. */
(function (g) {
  'use strict';

  var MAJU = {
    jp: 1, kr: 1, tw: 1, hk: 1, mo: 1, sg: 1, de: 1, ch: 1, li: 1, it: 1, nl: 1, be: 1, lu: 1, fr: 1, es: 1, pt: 1,
    gb: 1, ie: 1, at: 1, cz: 1, pl: 1, hu: 1, si: 1, hr: 1, se: 1, no: 1, fi: 1, dk: 1, is: 1, ee: 1, lv: 1, lt: 1,
    mt: 1, cy: 1, gr: 1, sm: 1, ad: 1, mc: 1, va: 1, ae: 1, qa: 1, bh: 1, kw: 1, om: 1, sa: 1
  };
  /* biaya dalam Rupiah (nilai game), tunggu dalam hari */
  var BIAYA = {
    maju: { tinggal: 18000000, tungguTinggal: 150, warga: 45000000, tungguWarga: 365 },
    berkembang: { tinggal: 6000000, tungguTinggal: 60, warga: 15000000, tungguWarga: 240 }
  };
  var SYARAT_WARGA_HARI = 1825; /* 5 tahun */

  function tingkat(neg) { return MAJU[neg] ? 'maju' : 'berkembang'; }
  function namaNeg(neg) {
    if (neg === 'id') return 'Indonesia';
    return (typeof window !== 'undefined' && window.KK_NEGARA_LABEL) ? window.KK_NEGARA_LABEL(neg) : String(neg).toUpperCase();
  }
  function rp(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function siapkan(S) {
    if (!S.ln) S.ln = { neg: 'id', masuk: -1, batas: -1, ban: {} };
    if (!S.ln.visa) S.ln.visa = {};
    if (!S.ln.warga) S.ln.warga = {};
    if (!S.ln.tinggal) S.ln.tinggal = {};
    return S.ln;
  }
  function punyaPaspor(S) {
    var LN = g.KK_LN;
    return !!(LN && LN.punyaPaspor && LN.punyaPaspor(S));
  }

  /* status: 'warga' | 'siap' | 'proses' | 'belum' ; wargaProses = kewarganegaraan sedang diurus */
  function statusVisa(S, neg) {
    var ln = siapkan(S);
    if (neg === 'id') return 'warga';
    var w = ln.warga[neg];
    if (w && w.status === 'warga') return 'warga';
    var v = ln.visa[neg];
    if (!v) return 'belum';
    return v.status === 'siap' ? 'siap' : 'proses';
  }

  function infoNegara(S, neg) {
    var t = tingkat(neg), b = BIAYA[t], ln = siapkan(S);
    var tinggal = ln.tinggal[neg] || 0;
    var w = ln.warga[neg] || null;
    var st = statusVisa(S, neg);
    var v = ln.visa[neg] || null;
    return {
      neg: neg, nama: namaNeg(neg), tingkat: t, status: st,
      biayaVisa: b.tinggal, tungguVisa: b.tungguTinggal,
      sisaVisa: v && v.status === 'proses' ? Math.max(0, v.selesai - (S.hari || 0)) : 0,
      hariTinggal: tinggal, syaratWarga: tinggal >= SYARAT_WARGA_HARI,
      biayaWarga: b.warga, tungguWarga: b.tungguWarga,
      wargaStatus: w ? w.status : null,
      sisaWarga: w && w.status === 'proses' ? Math.max(0, w.selesai - (S.hari || 0)) : 0,
      punyaPaspor: punyaPaspor(S)
    };
  }

  /* cek apakah boleh pindah domisili ke negara ini */
  function cekPindah(S, neg) {
    if (!neg || neg === 'id') return { ok: true };
    if (!punyaPaspor(S)) return { ok: false, teks: 'Butuh E-Paspor RI dulu (Layanan Warga → Imigrasi) untuk pindah ke ' + namaNeg(neg) + '.' };
    var st = statusVisa(S, neg);
    if (st === 'warga' || st === 'siap') return { ok: true };
    var inf = infoNegara(S, neg);
    if (st === 'proses') return { ok: false, teks: 'Visa tinggal ' + inf.nama + ' masih diproses (' + inf.sisaVisa + ' hari lagi).' };
    return { ok: false, teks: 'Butuh visa tinggal ' + inf.nama + ' dulu. Ajukan di Layanan Warga → Imigrasi (biaya ' + rp(inf.biayaVisa) + ', tunggu ~' + inf.tungguVisa + ' hari).' };
  }

  function bisaPindahLN(S, neg) { return cekPindah(S, neg).ok; }

  function bayar(S, jml, ket) {
    var UANG = g.KK_UANG;
    if (!UANG || !UANG.bayarPilihan) return 'Sistem pembayaran belum siap.';
    var by = UANG.bayarPilihan(S, jml, ket, S._metodeBayar || 'bank', { rp: true });
    if (by !== true && !S._metodeBayar) by = UANG.bayarPilihan(S, jml, ket, 'dompet', { rp: true });
    return by === true ? true : 'Saldo belum cukup untuk ' + rp(jml) + ' (' + ket + ').';
  }

  function ajukanVisa(S, neg) {
    var ln = siapkan(S);
    if (neg === 'id') return 'Warga Indonesia tidak perlu visa di Indonesia.';
    if (!punyaPaspor(S)) return 'Butuh E-Paspor RI dulu (Layanan Warga → Imigrasi).';
    var st = statusVisa(S, neg);
    if (st === 'warga') return 'Kamu sudah warga negara ' + namaNeg(neg) + '.';
    if (st === 'siap') return 'Visa tinggal ' + namaNeg(neg) + ' sudah aktif.';
    if (st === 'proses') return 'Visa tinggal ' + namaNeg(neg) + ' sedang diproses.';
    var inf = infoNegara(S, neg);
    var by = bayar(S, inf.biayaVisa, 'Visa tinggal ' + inf.nama);
    if (by !== true) return by;
    ln.visa[neg] = { status: 'proses', mulai: S.hari || 0, selesai: (S.hari || 0) + inf.tungguVisa };
    return { ok: true, menit: 60, teks: '🛂 Visa tinggal ' + inf.nama + ' diajukan (' + rp(inf.biayaVisa) + '). Selesai dalam ~' + inf.tungguVisa + ' hari.' };
  }

  function ajukanWarga(S, neg) {
    var ln = siapkan(S);
    if (neg === 'id' || !neg) return 'Pilih negara tujuan dulu.';
    if (!punyaPaspor(S)) return 'Butuh E-Paspor RI dulu (Layanan Warga → Imigrasi).';
    var inf = infoNegara(S, neg);
    if (inf.status === 'warga') return 'Kamu sudah warga negara ' + inf.nama + '.';
    if (inf.wargaStatus === 'proses') return 'Permohonan kewarganegaraan ' + inf.nama + ' sedang diproses (' + inf.sisaWarga + ' hari lagi).';
    if (inf.status !== 'siap') return 'Visa tinggal ' + inf.nama + ' harus aktif dulu sebelum mengajukan kewarganegaraan.';
    if (!inf.syaratWarga) return 'Syarat kewarganegaraan ' + inf.nama + ': tinggal minimal 5 tahun. Baru ' + Math.floor(inf.hariTinggal / 365) + ' tahun ' + (Math.floor(inf.hariTinggal % 365)) + ' hari.';
    var by = bayar(S, inf.biayaWarga, 'Kewarganegaraan ' + inf.nama);
    if (by !== true) return by;
    ln.warga[neg] = { status: 'proses', mulai: S.hari || 0, selesai: (S.hari || 0) + inf.tungguWarga };
    return { ok: true, menit: 90, teks: '🏅 Permohonan kewarganegaraan ' + inf.nama + ' diajukan (' + rp(inf.biayaWarga) + '). Proses ~' + inf.tungguWarga + ' hari.' };
  }

  /* dipanggil tiap hari: naikkan hari tinggal, selesaikan visa & kewarganegaraan */
  function tickHari(S, nBaru, kabar) {
    if (!S) return;
    var ln = siapkan(S);
    kabar = kabar || [];
    Object.keys(ln.visa).forEach(function (neg) {
      var v = ln.visa[neg];
      if (v && v.status === 'proses' && nBaru >= v.selesai) {
        v.status = 'siap';
        kabar.push('🛂 Visa tinggal ' + namaNeg(neg) + ' sudah jadi! Kamu sekarang bisa pindah domisili ke sana.');
      }
    });
    Object.keys(ln.warga).forEach(function (neg) {
      var w = ln.warga[neg];
      if (w && w.status === 'proses' && nBaru >= w.selesai) {
        w.status = 'warga';
        w.sejak = nBaru;
        var R = g.KK_REAL && g.KK_REAL.siapkan ? g.KK_REAL.siapkan(S) : null;
        if (R && R.paspor) R.paspor.punya = false;
        kabar.push('🏅 Kamu resmi jadi warga negara ' + namaNeg(neg) + '! Paspor RI dicabut — paspor ' + namaNeg(neg) + ' harus diurus sendiri.');
      }
    });
    /* hitung hari tinggal: hari ketika rumah ada di negara itu & visa tinggal aktif */
    var rw = S.rumah && S.rumah.wilayah;
    var negRumah = rw && rw.kabId && g.KK_LN && g.KK_LN.negaraKab ? g.KK_LN.negaraKab(rw.kabId) : 'id';
    if (negRumah && negRumah !== 'id') {
      var st = statusVisa(S, negRumah);
      if (st === 'siap' || st === 'warga') ln.tinggal[negRumah] = (ln.tinggal[negRumah] || 0) + 1;
    }
    return kabar;
  }

  g.KK_VISA = {
    MAJU: MAJU, BIAYA: BIAYA, SYARAT_WARGA_HARI: SYARAT_WARGA_HARI,
    tingkat: tingkat, statusVisa: statusVisa, infoNegara: infoNegara, cekPindah: cekPindah, bisaPindahLN: bisaPindahLN,
    ajukanVisa: ajukanVisa, ajukanWarga: ajukanWarga, tickHari: tickHari
  };
})(typeof window !== 'undefined' ? window : globalThis);
