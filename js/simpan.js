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

  g.KK_SIMPAN = {
    MAKS_SLOT: MAKS_SLOT,
    baca: function () { try { var t = localStorage.getItem(KUNCI); return t ? JSON.parse(t) : null; } catch (e) { return null; } },
    tulis: function (s) { try { localStorage.setItem(KUNCI, JSON.stringify(s)); return true; } catch (e) { return false; } },
    hapus: function () { try { localStorage.removeItem(KUNCI); } catch (e) {} },
    bacaSlot: bacaSlot,
    tulisSlot: tulisSlot,
    hapusSlot: hapusSlot,
    daftarSlot: daftarSlot
  };
})(window);
