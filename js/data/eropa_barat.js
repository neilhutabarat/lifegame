/* eropa_barat.js — Peta Wilayah Eropa Barat & Kepulauan Inggris (Eropa Tahap 3):
   Belanda (nl), Belgia (be), Luksemburg (lu), Prancis (fr), Monako (mc),
   Andorra (ad), Spanyol (es), Portugal (pt), Britania Raya (gb), Irlandia (ie). */
(function (g) {
  'use strict';
  function bangun(prov, nama, list) {
    return {
      prov: prov, nama: nama, kota: list[0][1], lat: list[0][2], lon: list[0][3],
      kec: list.map(function (r) {
        return { id: r[0], nama: r[1], lat: r[2], lon: r[3], medan: r[4], desa: r[5].split('|'), pulau: r[6] || 0 };
      })
    };
  }

  /* (nl, be, fr dipisah ke belanda.js, belgia.js, prancis.js) */

  var LU_DATA = {
    lu_luksemburg: bangun('Luksemburg', 'Luxembourg City, Esch & Vianden', [
      ['lu_lux_kota', 'Luxembourg City, Kirchberg & Esch-sur-Alzette', 49.6116, 6.1319, 'kota', 'Grund Luxembourg|Kirchberg|Esch-sur-Alzette|Ettelbruck|Vianden']
    ])
  };
  var A_LU = ['lu_luksemburg', 'Luksemburg', LU_DATA, null, { lu_lux_kota: ['Centre Culturel Islamique Luxembourg'] }, { luarNegeri: true, negara: 'lu', penduduk: { lu_luksemburg: 660000 } }];

  /* === 2. MONAKO (MC), ANDORRA (AD) === */

  var MC_DATA = {
    mc_monako: bangun('Kepangeranan Monako', 'Monte Carlo, La Condamine & Fontvieille', [
      ['mc_mcm_kota', 'Monte Carlo Casino, Port Hercule & Fontvieille', 43.7384, 7.4246, 'kota', 'Monte Carlo|Port Hercule (F1 Circuit)|Monaco-Ville|Fontvieille|Larvotto']
    ])
  };
  var A_MC = ['mc_monako', 'Monako', MC_DATA, null, {}, { luarNegeri: true, negara: 'mc', penduduk: { mc_monako: 39000 } }];

  var AD_DATA = {
    ad_andorra: bangun('Andorra (Pegunungan Pirenia)', 'Andorra la Vella, Escaldes & Pas de la Casa', [
      ['ad_and_kota', 'Andorra la Vella, Pas de la Casa (↔ Prancis) & La Seu (↔ Spanyol)', 42.5063, 1.5218, 'gunung', 'Andorra la Vella|Escaldes-Engordany|Pas de la Casa (↔ Prancis)|Sant Julià de Lòria (↔ Spanyol)|Soldeu']
    ])
  };
  var A_AD = ['ad_andorra', 'Andorra', AD_DATA, null, {}, { luarNegeri: true, negara: 'ad', penduduk: { ad_andorra: 80000 } }];

  [A_LU, A_MC, A_AD].forEach(function (a) {
    if (g.KK_WILAYAH && g.KK_WILAYAH.daftarProvinsi) g.KK_WILAYAH.daftarProvinsi.apply(null, a);
    else { g._KK_PENDING_PROV = g._KK_PENDING_PROV || []; g._KK_PENDING_PROV.push(a); }
  });
})(typeof window !== 'undefined' ? window : this);
