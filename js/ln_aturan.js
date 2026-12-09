/* ln_aturan.js — Malaysia Timur (Sarawak, Sabah) & Brunei lewat jalur darat: pos lintas batas, bebas visa WNI, overstay, dompet MYR/BND, bus lokal.
   Sumber (dicek 30 Nov 2026): bebas visa WNI Malaysia 30 hari & Brunei 14 hari (Passport Index 2026 / Wikipedia / GNFI);
   PLBN Entikong–Tebedu, Aruk–Biawak, Jagoi Babang–Serikin, Nanga Badau (Badau)–Lubok Antu (setkab/Kemlu/IKMAS 2024).
   Nilai game (bukan data resmi): tarif bus per km, tiket feri Nunukan–Tawau, larangan masuk 30 hari setelah deportasi.
   Mengikuti pola KK_SG (js/sg_aturan.js). Kendaraan pribadi RI tidak boleh dibawa (butuh izin kendaraan asing). */
(function (g) {
  'use strict';
  var BAN_HARI = 30;
  var NEGARA = {
    my: { id: 'my', nama: 'Malaysia', bendera: '🇲🇾', hari: 30, mata: 'MYR', simbol: 'RM', tarifKm: 0.30, tarifMin: 1.5 },
    bn: { id: 'bn', nama: 'Brunei Darussalam', bendera: '🇧🇳', hari: 14, mata: 'BND', simbol: 'B$', tarifKm: 0.22, tarifMin: 1.0 },
    tl: { id: 'tl', nama: 'Timor-Leste', bendera: '🇹🇱', hari: 30, mata: 'USD', simbol: '$', tarifKm: 0.25, tarifMin: 1.0, voaUsd: 30 },
    th: { id: 'th', nama: 'Thailand', bendera: '🇹🇭', hari: 30, mata: 'THB', simbol: '฿', tarifKm: 3.0, tarifMin: 20 }
  };
  /* indo = sisi Indonesia {kab, kec}; luar = sisi asing; biayaRp = tiket feri/angkutan penyeberangan (nilai game) */
  var POS = [
    { id: 'entikong', nama: 'PLBN Entikong ↔ Tebedu', indo: ['sanggau', 'sgu_entikong'], luar: ['my_serian', 'my_srn_tebedu'], neg: 'my', biayaRp: 0 },
    { id: 'aruk', nama: 'PLBN Aruk ↔ Biawak (Lundu)', indo: ['sambas', 'sbs_sajingan'], luar: ['my_kuching', 'my_kch_lundu'], neg: 'my', biayaRp: 0 },
    { id: 'jagoi', nama: 'PLBN Jagoi Babang ↔ Serikin (Bau)', indo: ['bengkayang', 'bky_jbabang'], luar: ['my_kuching', 'my_kch_bau'], neg: 'my', biayaRp: 0 },
    { id: 'badau', nama: 'PLBN Nanga Badau ↔ Lubok Antu', indo: ['kapuashulu', 'kh_badau'], luar: ['my_sriaman', 'my_sri_lubokantu'], neg: 'my', biayaRp: 0 },
    { id: 'nunukan', nama: 'Pelabuhan Nunukan ↔ Tawau (kapal)', indo: ['nunukan', 'nnk_kota'], luar: ['my_tawau', 'my_twu_tawau'], neg: 'my', biayaRp: 350000 },
    { id: 'batam_stulang', nama: 'Batam Centre ↔ Stulang Laut (Johor Bahru)', indo: ['batam', 'btm_batamkota'], luar: ['my_johor', 'my_jhr_jb'], neg: 'my', biayaRp: 450000 },
    { id: 'karimun_kukup', nama: 'Tanjung Balai Karimun ↔ Kukup (Johor)', indo: ['karimun', 'krm_karimun'], luar: ['my_johor', 'my_jhr_kulai'], neg: 'my', biayaRp: 380000 },
    { id: 'dumai_melaka', nama: 'Pelabuhan Dumai ↔ Bandar Hilir Melaka', indo: ['dumai', 'dmi_dumaikota'], luar: ['my_melaka', 'my_mlk_tengah'], neg: 'my', biayaRp: 550000 },
    { id: 'belawan_penang', nama: 'Belawan (Medan) ↔ Swettenham Pier (Penang)', indo: ['medan', 'mdn_medanbelawan'], luar: ['my_penang', 'my_png_georgetown'], neg: 'my', biayaRp: 650000 },
    { id: 'tujoh', nama: 'Sungai Tujoh (Miri) ↔ Kuala Belait', luar: ['my_miri', 'my_mri_sibuti'], luar2: ['bn_belait', 'bn_bl_kbelait'], neg: 'my', neg2: 'bn', biayaRp: 0 },
    { id: 'pandaruan', nama: 'Pandaruan (Limbang) ↔ Bangar (Temburong)', luar: ['my_limbang', 'my_lmb_limbang'], luar2: ['bn_temburong', 'bn_tb_bangar'], neg: 'my', neg2: 'bn', biayaRp: 0 },
    { id: 'bkh_sadao', nama: 'ICQS Bukit Kayu Hitam ↔ Sadao/Danok (Thailand)', luar: ['my_kedah', 'my_kdh_kubangpasu'], luar2: ['th_songkhla', 'th_skl_sadao'], neg: 'my', neg2: 'th', biayaRp: 0 },
    { id: 'padangbesar', nama: 'ICQS Padang Besar (Perlis) ↔ Padang Besar (TH)', luar: ['my_perlis', 'my_pls_padangbesar'], luar2: ['th_songkhla', 'th_skl_sadao'], neg: 'my', neg2: 'th', biayaRp: 0 },
    { id: 'wangkelian', nama: 'Wang Kelian (Perlis) ↔ Wang Prachan (Satun)', luar: ['my_perlis', 'my_pls_padangbesar'], luar2: ['th_satun', 'th_stn_khuandon'], neg: 'my', neg2: 'th', biayaRp: 0 },
    { id: 'betong', nama: 'ICQS Bukit Berapit (Perak) ↔ Betong (Yala)', luar: ['my_perak', 'my_prk_kkangsar'], luar2: ['th_yala', 'th_yla_betong'], neg: 'my', neg2: 'th', biayaRp: 0 },
    { id: 'rantaupanjang', nama: 'ICQS Rantau Panjang ↔ Su-ngai Kolok (Narathiwat)', luar: ['my_kelantan', 'my_kln_pasirmas'], luar2: ['th_narathiwat', 'th_nrw_kolok'], neg: 'my', neg2: 'th', biayaRp: 0 },
    { id: 'motaain', nama: 'PLBN Motaain (Belu) ↔ Batugade', indo: ['belu', 'blu_tasifetotimur'], luar: ['tl_bobonaro', 'tl_bb_balibo'], neg: 'tl', biayaRp: 0 },
    { id: 'motamasin', nama: 'PLBN Motamasin (Malaka) ↔ Salele', indo: ['malaka', 'mlk_kobalimatimur'], luar: ['tl_covalima', 'tl_cv_tilomar'], neg: 'tl', biayaRp: 0 },
    { id: 'wini', nama: 'PLBN Wini (TTU) ↔ Sakato (Oecusse)', indo: ['timortengahutara', 'ttu_insanautara'], luar: ['tl_oecusse', 'tl_oc_pantemacassar'], neg: 'tl', biayaRp: 0 }
  ];

  function siapkan(S) {
    if (!S) return null;
    if (!S.ln) S.ln = { neg: 'id', masuk: -1, batas: -1, ban: { my: -1, bn: -1, tl: -1, th: -1 } };
    if (!S.ln.ban) S.ln.ban = { my: -1, bn: -1, tl: -1, th: -1 };
    if (typeof S.ln.ban.tl !== 'number') S.ln.ban.tl = -1;
    if (typeof S.ln.ban.th !== 'number') S.ln.ban.th = -1;
    g.KK_LN_AKSES = { my: S.ln.neg === 'my', bn: S.ln.neg === 'bn', tl: S.ln.neg === 'tl', th: S.ln.neg === 'th' };
    return S.ln;
  }
  function negaraKab(kabId) {
    kabId = String(kabId || '');
    if (kabId.indexOf('my_') === 0) return 'my';
    if (kabId.indexOf('bn_') === 0) return 'bn';
    if (kabId.indexOf('tl_') === 0) return 'tl';
    if (kabId.indexOf('th_') === 0) return 'th';
    if (kabId.indexOf('sg_') === 0) return 'sg';
    return 'id';
  }
  function punyaPaspor(S) { var R = g.KK_REAL && g.KK_REAL.siapkan(S); return !!(R && R.paspor && R.paspor.punya); }
  function lokSekarang(S) { return (g.KK_OJEK && g.KK_OJEK.lokasiSekarang) ? g.KK_OJEK.lokasiSekarang(S) : null; }
  function diLN(S) { var l = S && S.ln; return !!(l && l.neg && l.neg !== 'id'); }
  function mataAktif(S) { var l = S && S.ln; return (l && NEGARA[l.neg]) ? NEGARA[l.neg].mata : null; }
  function rumahDiLN(S) { var w = S.rumah && S.rumah.wilayah; return !!(w && w.kabId && /^(my|bn|tl|th)_/.test(String(w.kabId))); }
  function pindahKe(S, kab, kec) {
    if (g.KK_WILAYAH && S.ojek) { S.ojek.lokasi = g.KK_WILAYAH.titikAwal(kab, kec); if (S.diri) S.diri.posisi = 'kedai'; }
  }
  function posUntukKab(S) { /* pos yang bisa dipakai dari lokasi sekarang */
    var l = lokSekarang(S), kab = l && l.kabId, neg = diLN(S) ? S.ln.neg : 'id', hasil = [];
    POS.forEach(function (p) {
      if (neg === 'id' && p.indo && p.indo[0] === kab) hasil.push({ pos: p, arah: 'masuk', ke: p.neg, dariSisi: p.indo, keSisi: p.luar });
      else if (neg !== 'id') {
        if (p.indo && p.neg === neg) hasil.push({ pos: p, arah: 'pulang', ke: 'id', dariSisi: p.luar, keSisi: p.indo });
        if (p.luar2 && p.neg === neg) hasil.push({ pos: p, arah: 'lintas', ke: p.neg2, dariSisi: p.luar, keSisi: p.luar2 });
        if (p.luar2 && p.neg2 === neg) hasil.push({ pos: p, arah: 'lintas', ke: p.neg, dariSisi: p.luar2, keSisi: p.luar });
      }
    });
    return hasil;
  }
  /* daftar untuk tampilan: semua pos relevan + alasan bila belum bisa dilewati */
  function daftarPos(S) {
    var l = siapkan(S), neg = diLN(S) ? S.ln.neg : 'id', lok = lokSekarang(S), kab = lok && lok.kabId, out = [];
    POS.forEach(function (p) {
      if (neg === 'id') { if (p.indo) out.push({ pos: p, arah: 'masuk', ke: p.neg, bisa: !!(p.indo && p.indo[0] === kab), alasan: (p.indo[0] !== kab) ? 'Harus berada di ' + (g.KK_WILAYAH.kab(p.indo[0]) || {}).nama : '' }); }
      else if (p.neg === neg || p.neg2 === neg) {
        var sisi = (p.neg === neg) ? p.luar : p.luar2;
        var ok = sisi[0] === kab, al = ok ? '' : 'Harus berada di ' + ((g.KK_WILAYAH.kab(sisi[0]) || {}).nama || sisi[0]);
        if (p.indo && p.neg === neg) out.push({ pos: p, arah: 'pulang', ke: 'id', bisa: ok, alasan: al });
        if (p.luar2) out.push({ pos: p, arah: 'lintas', ke: p.neg === neg ? p.neg2 : p.neg, bisa: ok, alasan: al });
      }
    });
    return out;
  }
  function aturanMasukNegara(S, ke) {
    var ln = siapkan(S), N = NEGARA[ke];
    if (!punyaPaspor(S)) return 'Wajib punya E-Paspor RI dulu (menu Imigrasi). Tanpa paspor tidak bisa melewati imigrasi ' + N.nama + '.';
    if ((S.hari || 0) < ln.ban[ke]) return '🚫 Kamu dilarang masuk ' + N.nama + ' sampai hari ke-' + ln.ban[ke] + ' (' + (ln.ban[ke] - S.hari) + ' hari lagi) karena overstay.';
    return null;
  }
  function bayarBus(S, km) { /* bus lokal dalam mata uang negara yang sedang dikunjungi */
    var neg = S.ln && NEGARA[S.ln.neg]; if (!neg) return 'Bus lokal hanya di luar negeri (Malaysia/Brunei/Timor-Leste/Thailand).';
    var tarif = Math.round(Math.max(neg.tarifMin, km * neg.tarifKm) * 100) / 100;
    var by = g.KK_EKO.bayarLn(S, neg.mata, tarif, 'Bus ' + km.toFixed(1) + ' km');
    return by === true ? tarif : by;
  }
  function lintas(S, idPos, arah) {
    var ln = siapkan(S), opsi = daftarPos(S).filter(function (o) { return o.pos.id === idPos && o.arah === arah; })[0];
    if (!opsi) return 'Pos lintas batas tidak tersedia dari lokasimu sekarang.';
    if (!opsi.bisa) return opsi.alasan || 'Belum bisa melewati pos ini.';
    var p = opsi.pos, ke = opsi.ke;
    if (ke !== 'id') { var tolak = aturanMasukNegara(S, ke); if (tolak) return tolak; }
    if (p.biayaRp > 0 && opsi.arah !== 'lintas') {
      var byF = g.KK_UANG.bayarPilihan(S, p.biayaRp, 'Tiket kapal ' + p.nama, S._metodeBayar || 'bank');
      if (byF !== true) return byF;
    }
    if (arah === 'masuk') {
      if (S.sg && S.sg.diSG) return 'Kamu masih di Singapura.';
      var N = NEGARA[ke], ketVoa = '';
      if (N.voaUsd > 0) {
        var eUsd = g.KK_EKO && g.KK_EKO.siapkan ? g.KK_EKO.siapkan(S) : null;
        if (eUsd && (eUsd.tabunganUsd || 0) >= N.voaUsd) {
          eUsd.tabunganUsd = Math.round((eUsd.tabunganUsd - N.voaUsd) * 100) / 100;
          ketVoa = ' Biaya Visa on Arrival $' + N.voaUsd + ' USD dipotong dari Dompet USD.';
        } else {
          var kursV = (g.KK_EKO && g.KK_EKO.kursLn) ? g.KK_EKO.kursLn(S, 'USD') : 14500;
          var rpVoa = Math.round(N.voaUsd * kursV);
          var byV = g.KK_UANG.bayarPilihan(S, rpVoa, 'Visa on Arrival ' + N.nama + ' ($' + N.voaUsd + ')', S._metodeBayar || 'bank');
          if (byV !== true) return 'Butuh $' + N.voaUsd + ' USD (atau Rp' + rpVoa.toLocaleString('id-ID') + ') untuk Visa on Arrival ' + N.nama + '.';
          ketVoa = ' Visa on Arrival $' + N.voaUsd + ' (Rp' + rpVoa.toLocaleString('id-ID') + ') terbayar.';
        }
      }
      pindahKe(S, p.luar[0], p.luar[1]);
      ln.neg = ke; ln.masuk = S.hari; ln.batas = S.hari + N.hari;
      g.KK_LN_AKSES = { my: ke === 'my', bn: ke === 'bn', tl: ke === 'tl', th: ke === 'th' };
      return { ok: true, menit: 90, teks: N.bendera + ' Lolos imigrasi ' + p.nama + '!' + ketVoa + ' Izin tinggal ' + N.hari + ' hari (sampai hari ke-' + ln.batas + '). Transaksi di ' + N.nama + ' memakai ' + N.mata + ' (' + N.simbol + ').' };
    }
    if (arah === 'pulang') {
      if (rumahDiLN(S)) return 'Rumah/basecamp kamu masih di luar negeri. Pindahkan domisili ke Indonesia dulu.';
      pindahKe(S, p.indo[0], p.indo[1]);
      ln.neg = 'id'; ln.batas = -1; g.KK_LN_AKSES = { my: false, bn: false, tl: false, th: false };
      if (S.ojek) S.ojek.lokasi = g.KK_WILAYAH.titikAwal(p.indo[0], p.indo[1]);
      return { ok: true, menit: 90, teks: '🇮🇩 Kembali ke Indonesia lewat ' + p.nama + '. Pemilih wilayah luar negeri ditutup lagi.' };
    }
    var Nb = NEGARA[ke];
    pindahKe(S, (ke === p.neg ? p.luar : p.luar2)[0], (ke === p.neg ? p.luar : p.luar2)[1]);
    ln.neg = ke; ln.masuk = S.hari; ln.batas = S.hari + Nb.hari;
    g.KK_LN_AKSES = { my: ke === 'my', bn: ke === 'bn', tl: ke === 'tl', th: ke === 'th' };
    return { ok: true, menit: 60, teks: Nb.bendera + ' Masuk ' + Nb.nama + ' lewat ' + p.nama + '. Bebas visa ' + Nb.hari + ' hari (sampai hari ke-' + ln.batas + ').' };
  }
  function deportasi(S, sebab, hariIni) {
    var ln = S.ln, neg = ln.neg, N = NEGARA[neg];
    ln.ban[neg] = (hariIni != null ? hariIni : (S.hari || 0)) + BAN_HARI;
    ln.neg = 'id'; ln.batas = -1; g.KK_LN_AKSES = { my: false, bn: false, tl: false, th: false };
    if (S.rumah) delete S.rumah.wilayah;
    if (S.ojek) { S.ojek.lokasi = null; S.ojek.online = false; }
    return '🚨 DIDEPORTASI dari ' + N.nama + ' (' + sebab + '). Dilarang masuk ' + BAN_HARI + ' hari. Kamu dipulangkan ke kota asal di Indonesia.';
  }
  function gantiHari(S, nLama, nBaru) {
    var ln = siapkan(S), kabar = [];
    if (!diLN(S)) return kabar;
    var N = NEGARA[ln.neg], sisa = ln.batas - nBaru;
    if (nBaru > ln.batas) { kabar.push(deportasi(S, 'overstay bebas visa ' + N.hari + ' hari', nBaru)); return kabar; }
    if (sisa <= 3 && sisa >= 0) kabar.push('⚠️ Imigrasi ' + N.nama + ': izin tinggal bebas visamu habis ' + (sisa === 0 ? 'HARI INI' : sisa + ' hari lagi') + '. Pulang lewat pos lintas batas!');
    return kabar;
  }
  function larangOjol(S) {
    if (!diLN(S)) return null;
    return 'Pemegang paspor RI dengan bebas visa tidak boleh bekerja di ' + NEGARA[S.ln.neg].nama + ' (ojol/taksi daring butuh izin kerja & lisensi setempat).';
  }
  function rumahJauh(S) {
    if (!diLN(S)) return null;
    if (rumahDiLN(S)) return null;
    return '🏠 Rumahmu ada di Indonesia. Untuk pulang pakai Layanan Warga → Imigrasi → pos lintas batas (atau pindahkan domisili lewat Info Lokasi).';
  }

  g.KK_LN = {
    NEGARA: NEGARA, POS: POS, BAN_HARI: BAN_HARI, siapkan: siapkan, negaraKab: negaraKab, diLN: diLN, mataAktif: mataAktif,
    daftarPos: daftarPos, posUntukKab: posUntukKab, lintas: lintas, bayarBus: bayarBus, gantiHari: gantiHari, deportasi: deportasi,
    larangOjol: larangOjol, rumahJauh: rumahJauh
  };
})(typeof window !== 'undefined' ? window : globalThis);
