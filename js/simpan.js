/* simpan.js — simpan otomatis & 5 slot simpanan manual di perangkat (localStorage). */
(function (g) {
  'use strict';
  var KUNCI = 'kopiKontainer.simpan.v1';
  var PREFIX_SLOT = 'kopiKontainer.slot.';
  var MAKS_SLOT = 5;

  function kunciSlot(i) { return PREFIX_SLOT + i; }
  function buatMeta(s) {
    if (!s) return null;
    return {
      nama: s.namaPemain || 'Driver',
      kota: s.kota || 'pontianak',
      hari: s.hari || 0,
      hariKe: s.hariKe || 1,
      saldo: (s.bank && typeof s.bank.saldo === 'number') ? s.bank.saldo : 0,
      dompet: (s.uang && typeof s.uang.dompet === 'number') ? s.uang.dompet : 0,
      waktu: Date.now()
    };
  }
  function bacaSlot(i) {
    if (i < 1 || i > MAKS_SLOT) return null;
    try {
      var t = localStorage.getItem(kunciSlot(i));
      if (!t) return null;
      var o = JSON.parse(t);
      return (o && o.data) ? o : null;
    } catch (e) { return null; }
  }
  function tulisSlot(i, s) {
    if (i < 1 || i > MAKS_SLOT || !s) return false;
    try {
      var paket = { meta: buatMeta(s), data: s };
      localStorage.setItem(kunciSlot(i), JSON.stringify(paket));
      return true;
    } catch (e) { return false; }
  }
  function hapusSlot(i) {
    if (i < 1 || i > MAKS_SLOT) return;
    try { localStorage.removeItem(kunciSlot(i)); } catch (e) {}
  }
  function daftarSlot() {
    var out = [];
    for (var i = 1; i <= MAKS_SLOT; i++) {
      var sl = bacaSlot(i);
      out.push({ slot: i, meta: sl ? sl.meta : null });
    }
    return out;
  }


  /* Migrasi sekali jalan: id 'banjar' dulu dipakai ganda (Kota Banjar Jabar & Kab. Banjar Kalsel).
     Kab. Banjar (Kalsel) kini 'kabbanjar'. Penanda: kecId bnj_* / kabNama 'Kab. Banjar' = Kalsel, banj_* / 'Kota Banjar' = Jabar.
     Tanpa penanda, ikut provinsi rumah (Jawa = Kota Banjar) dan default Kalsel. */
  function migrasiBanjar(d) {
    if (!d || typeof d !== 'object' || d.migBanjar) return d;
    d.migBanjar = 1;
    function pilih(o) {
      var t = String(o.kecId || '') + ' ' + String(o.kabNama || '') + ' ' + String(o.provNama || o.prov || '');
      if (/(^|\s)bnj_|Kab\. Banjar|Martapura|Kalimantan Selatan/i.test(t)) return 1;
      if (/(^|\s)banj_|Kota Banjar|Jawa Barat/i.test(t)) return -1;
      return 0;
    }
    var suara = 0;
    (function cari(o, dalam) {
      if (!o || typeof o !== 'object' || dalam > 10) return;
      if (!Array.isArray(o) && o.kabId === 'banjar') suara += pilih(o);
      Object.keys(o).forEach(function (k) { cari(o[k], dalam + 1); });
    })(d, 0);
    var kalsel;
    if (suara !== 0) kalsel = suara > 0;
    else {
      var pv = String((d.rumah && d.rumah.wilayah && (d.rumah.wilayah.provNama || d.rumah.wilayah.prov)) || '');
      kalsel = !/Jawa/i.test(pv);
    }
    var GANTI = /(^|[:|>])banjar(?=$|[:|>])/;
    (function ubah(o, dalam) {
      if (!o || typeof o !== 'object' || dalam > 10) return;
      var lokal = (!Array.isArray(o) && o.kabId === 'banjar') ? pilih(o) : 0;
      var pakai = lokal ? lokal > 0 : kalsel;
      Object.keys(o).forEach(function (k) {
        var v = o[k];
        if (typeof v === 'string' && v.length < 90 && pakai && GANTI.test(v)) o[k] = v.replace(GANTI, '$1kabbanjar');
        else if (v && typeof v === 'object') ubah(v, dalam + 1);
        if (k === 'banjar' && pakai && !Array.isArray(o) && !('kabbanjar' in o)) { o.kabbanjar = o[k]; delete o[k]; }
      });
    })(d, 0);
    return d;
  }

  /* Migrasi sekali jalan: teman lama tanpa kabId dulu dianggap 'satu kota dengan pemain' di mana pun pemain berada
     (datang segera / berkunjung tiap hari walau beda pulau). Kini diberi domisili rumah pemain. */
  function migrasiKabTeman(d) {
    if (!d || typeof d !== 'object' || d.migKabTeman) return d;
    d.migKabTeman = 1;
    var dom = (d.rumah && d.rumah.wilayah && d.rumah.wilayah.kabId) || d.kota;
    if (!dom || !Array.isArray(d.teman)) return d;
    d.teman.forEach(function (x) { if (x && typeof x === 'object' && !x.kabId) x.kabId = dom; });
    return d;
  }

  /* Migrasi sekali jalan: buang pilihan jalur Travel yang tersimpan di save lama (bisa memuat rute darat
     Kalimantan-Jawa dari bug id 'banjar'); jalur dihitung ulang dari graf rute yang sudah benar. */
  function migrasiJalur(d) {
    if (!d || typeof d !== 'object' || d.migJalur) return d;
    d.migJalur = 1;
    if (d.travel && typeof d.travel === 'object' && !d.travel.trip) d.travel.jalurPilihan = null;
    return d;
  }

  g.KK_SIMPAN = {
    MAKS_SLOT: MAKS_SLOT,
    baca: function () { try { var t = localStorage.getItem(KUNCI); return t ? JSON.parse(t) : null; } catch (e) { return null; } },
    tulis: function (s) { try { localStorage.setItem(KUNCI, JSON.stringify(s)); return true; } catch (e) { return false; } },
    hapus: function () { try { localStorage.removeItem(KUNCI); } catch (e) {} },
    bacaSlot: bacaSlot,
    tulisSlot: tulisSlot,
    hapusSlot: hapusSlot,
    daftarSlot: daftarSlot,
    migrasiBanjar: migrasiBanjar,
    migrasiKabTeman: migrasiKabTeman,
    migrasiJalur: migrasiJalur
  };
})(window);
