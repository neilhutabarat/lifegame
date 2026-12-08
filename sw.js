/* sw.js — supaya game tetap jalan tanpa internet. Naikkan VERSI setiap rilis. */
var VERSI = 'kk-25-580';
/* aset inti ringan — 100% desain kode asli seluruh mobil, bus & motor + 300 game PS1-PS5/PC + WiFi multi-ISP */
var BERKAS = ['./', 'index.html', 'css/game.css', 'css/segar.css', 'css/pro.css', 'js/data/nyata.js', 'js/data/sejarah.js', 'js/data/katalog_nyata.js', 'js/data/katalog_online_plus.js', 'js/data/aplikasi_hp.js', 'js/data/game_wifi.js', 'js/data/kalbar.js', 'js/data/kalteng.js', 'js/data/kaltim.js', 'js/data/kalsel.js', 'js/data/kaltara.js', 'js/data/jakarta.js', 'js/data/banten.js', 'js/data/jabar.js', 'js/data/jateng.js', 'js/data/diy.js', 'js/data/jatim.js', 'js/data/bali.js', 'js/data/ntb.js', 'js/data/ntt.js', 'js/data/sulsel.js', 'js/data/sulbar.js', 'js/data/sultra.js', 'js/data/sulteng.js', 'js/data/gorontalo.js', 'js/data/sulut.js', 'js/data/maluku.js', 'js/data/malut.js', 'js/data/papuabaratdaya.js', 'js/data/papuabarat.js', 'js/data/papua.js', 'js/data/papuatengah.js', 'js/data/papuapegunungan.js', 'js/data/papuaselatan.js', 'js/data/singapura.js', 'js/data/malaysia.js', 'js/data/brunei.js', 'js/data/timorleste.js',
  'js/sg_aturan.js', 'js/ln_aturan.js', 'js/data/menu.js', 'js/data/aceh.js', 'js/data/sumut.js', 'js/data/sumbar.js', 'js/data/riau.js', 'js/data/kepri.js', 'js/data/jambi.js', 'js/data/sumsel.js', 'js/data/babel.js', 'js/data/bengkulu.js', 'js/data/lampung.js', 'js/data/rute.js', 'js/kalender.js', 'js/simpan.js', 'js/uang.js', 'js/diri.js', 'js/npc_pool.js', 'js/teman.js', 'js/stok.js', 'js/motor.js', 'js/mobil.js', 'js/ekspedisi.js', 'js/antarkota_motor.js', 'js/kerja_supir.js', 'js/kerja_distributor.js', 'js/kerja_bus.js', 'js/onlyfans.js', 'js/pasif_usd.js', 'js/kerja_karier.js', 'js/ojek.js', 'js/travel.js', 'js/properti.js', 'js/antar.js', 'js/karyawan.js', 'js/dunia.js', 'js/usaha.js', 'js/jualan.js', 'js/karakter_editor.js', 'js/mobil_desain.js', 'js/motor_desain.js', 'js/adegan.js', 'js/adegan_hb.js', 'js/rambut_trace.js', 'js/cowok_trace.js', 'js/suara.js', 'js/kehidupan.js', 'js/ekosistem.js', 'js/dunia_nyata.js', 'js/tanki.js', 'js/ponsel.js', 'js/peta_maritim.js', 'js/kerja_kapal.js', 'js/tempat_makan.js', 'js/main.js', 'manifest.webmanifest', 'img/ikon-192.png', 'img/ikon-512.png', 'img/mobil/aventadorsvj.webp', 'img/mobil/huracanevo.webp', 'img/mobil/ferrarif8.webp', 'img/mobil/ferrari488pista.webp', 'img/mobil/audir8_19.webp', 'img/mobil/phantom19.webp', 'img/mobil/alphard.webp', 'img/mobil/landcruiser.webp'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(VERSI).then(function (c) { return c.addAll(BERKAS); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x !== VERSI; }).map(function (x) { return caches.delete(x); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(function (r) {
    if (r.ok && new URL(e.request.url).origin === location.origin) { var salin = r.clone(); caches.open(VERSI).then(function (c) { c.put(e.request, salin); }); }
    return r;
  }).catch(function () { return caches.match(e.request); }));
});
