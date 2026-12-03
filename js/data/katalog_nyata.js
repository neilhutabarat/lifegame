/* katalog_nyata.js — Fase 4 (Poin 9, 10, 13):
   Katalog realistis dunia nyata Indonesia mulai Januari 2020 s/d 2026+:
   - Tepat 14 brand HP resmi (Apple, Samsung, Huawei, Google, Xiaomi/Redmi/POCO, OPPO, vivo, iQOO, realme, Infinix, TECNO, Sony, Sharp, ASUS)
   - Lini seri & varian RAM/Storage + harga peluncuran Indonesia sesuai tanggal/bulan rilis asli
   - Tablet/iPad, Laptop, Komputer PC, Konsol & Game, Motor, Mobil, serta Elektronik/Furniture rumah dengan bulanRilis & dampak nyata. */
(function (g) {
  'use strict';
  var N = g.KK_NYATA;
  if (!N) return;

  function fmtStor(gb) { return gb >= 1024 ? (gb / 1024) + 'TB' : gb + 'GB'; }

  /* ---------- 1. EXPANDER SERI HP (14 BRAND RESMI SAJA, 2019/2020 - 2026) ---------- */
  var SERI_HP = [
    /* ===================== APPLE (iPhone 11 s/d iPhone 17 Series — Lengkap Semua Varian Resmi) ===================== */
    { seriId: 'iphone11', merek: 'Apple', nama: 'iPhone 11', tahun: 2019, bln: 9, mah: 3110, watt: 18, port: 'lightning', chip: 'Apple A13 Bionic', maAktif: 330, kam: 1.38, ket: 'Liquid Retina 6,1" · Dual 12 MP · IP68',
      varian: [[4, 64, 12999000, 'iphone11'], [4, 128, 14199000], [4, 256, 16199000]] },
    { seriId: 'iphone11pro', merek: 'Apple', nama: 'iPhone 11 Pro', tahun: 2019, bln: 9, mah: 3046, watt: 18, port: 'lightning', chip: 'Apple A13 Bionic', maAktif: 325, kam: 1.48, ket: 'Super Retina XDR 5,8" · Triple 12 MP Pro',
      varian: [[4, 64, 18499000], [4, 256, 21799000], [4, 512, 25799000]] },
    { seriId: 'iphone11pm', merek: 'Apple', nama: 'iPhone 11 Pro Max', tahun: 2019, bln: 9, mah: 3969, watt: 18, port: 'lightning', chip: 'Apple A13 Bionic', maAktif: 340, kam: 1.50, ket: 'Super Retina XDR 6,5" · Triple 12 MP · Baterai awet',
      varian: [[4, 64, 19999000], [4, 256, 23699000], [4, 512, 27499000]] },
    { seriId: 'iphonese2', merek: 'Apple', nama: 'iPhone SE (2020)', tahun: 2020, bln: 4, mah: 1821, watt: 18, port: 'lightning', chip: 'Apple A13 Bionic', maAktif: 315, kam: 1.28, ket: 'Retina 4,7" Touch ID · Chip flagship ringkas',
      varian: [[3, 64, 7999000], [3, 128, 8999000], [3, 256, 10999000]] },
    { seriId: 'iphone12mini', merek: 'Apple', nama: 'iPhone 12 mini', tahun: 2020, bln: 10, mah: 2227, watt: 20, port: 'lightning', chip: 'Apple A14 Bionic (5nm)', maAktif: 310, kam: 1.46, ket: 'OLED 5,4" compact · 5G · MagSafe · Ceramic Shield',
      varian: [[4, 64, 12999000], [4, 128, 14499000], [4, 256, 15999000]] },
    { seriId: 'iphone12', merek: 'Apple', nama: 'iPhone 12', tahun: 2020, bln: 10, mah: 2815, watt: 20, port: 'lightning', chip: 'Apple A14 Bionic (5nm)', maAktif: 320, kam: 1.48, ket: 'Super Retina XDR 6,1" · 5G · Dual 12 MP Dolby Vision',
      varian: [[4, 64, 14999000, 'iphone12'], [4, 128, 16499000], [4, 256, 17999000]] },
    { seriId: 'iphone12pro', merek: 'Apple', nama: 'iPhone 12 Pro', tahun: 2020, bln: 10, mah: 2815, watt: 20, port: 'lightning', chip: 'Apple A14 Bionic (5nm)', maAktif: 330, kam: 1.60, ket: 'Stainless Steel · LiDAR Scanner · ProRAW 12 MP',
      varian: [[6, 128, 18499000], [6, 256, 20999000], [6, 512, 24999000]] },
    { seriId: 'iphone12pm', merek: 'Apple', nama: 'iPhone 12 Pro Max', tahun: 2020, bln: 10, mah: 3687, watt: 20, port: 'lightning', chip: 'Apple A14 Bionic (5nm)', maAktif: 345, kam: 1.66, ket: 'OLED 6,7" · Sensor-shift OIS · LiDAR · Flagship 2020',
      varian: [[6, 128, 20499000], [6, 256, 22999000], [6, 512, 26999000]] },
    { seriId: 'iphone13mini', merek: 'Apple', nama: 'iPhone 13 mini', tahun: 2021, bln: 9, mah: 2438, watt: 20, port: 'lightning', chip: 'Apple A15 Bionic (5nm)', maAktif: 300, kam: 1.56, ket: 'OLED 5,4" · Mode Sinematik · Sensor-shift OIS',
      varian: [[4, 128, 12999000], [4, 256, 14499000], [4, 512, 17499000]] },
    { seriId: 'iphone13', merek: 'Apple', nama: 'iPhone 13', tahun: 2021, bln: 9, mah: 3240, watt: 20, port: 'lightning', chip: 'Apple A15 Bionic (5nm)', maAktif: 310, kam: 1.58, ket: 'OLED 6,1" · Mode Sinematik · Baterai jauh lebih awet',
      varian: [[4, 128, 14999000, 'iphone13'], [4, 256, 17499000], [4, 512, 20999000]] },
    { seriId: 'iphone13pro', merek: 'Apple', nama: 'iPhone 13 Pro', tahun: 2021, bln: 9, mah: 3095, watt: 23, port: 'lightning', chip: 'Apple A15 Bionic 5-Core GPU', maAktif: 320, kam: 1.72, ket: 'ProMotion 120Hz · Telephoto 3× · ProRes Video',
      varian: [[6, 128, 18499000], [6, 256, 20999000], [6, 512, 24999000], [6, 1024, 28999000]] },
    { seriId: 'iphone13pm', merek: 'Apple', nama: 'iPhone 13 Pro Max', tahun: 2021, bln: 9, mah: 4352, watt: 27, port: 'lightning', chip: 'Apple A15 Bionic 5-Core GPU', maAktif: 330, kam: 1.76, ket: 'OLED 6,7" ProMotion 120Hz · Raja daya tahan baterai 2021',
      varian: [[6, 128, 19999000], [6, 256, 22999000], [6, 512, 26999000], [6, 1024, 30999000]] },
    { seriId: 'iphonese3', merek: 'Apple', nama: 'iPhone SE (2022)', tahun: 2022, bln: 3, mah: 2018, watt: 20, port: 'lightning', chip: 'Apple A15 Bionic', maAktif: 305, kam: 1.38, ket: '5G · A15 Bionic · Desain klasik Touch ID',
      varian: [[4, 64, 7999000], [4, 128, 9499000], [4, 256, 10999000]] },
    { seriId: 'iphone14', merek: 'Apple', nama: 'iPhone 14', tahun: 2022, bln: 9, mah: 3279, watt: 20, port: 'lightning', chip: 'Apple A15 Bionic 5-Core GPU', maAktif: 310, kam: 1.62, ket: 'Action Mode · Photonic Engine · Deteksi Tabrakan',
      varian: [[6, 128, 15999000, 'iphone14'], [6, 256, 18999000], [6, 512, 22999000]] },
    { seriId: 'iphone14plus', merek: 'Apple', nama: 'iPhone 14 Plus', tahun: 2022, bln: 9, mah: 4325, watt: 20, port: 'lightning', chip: 'Apple A15 Bionic 5-Core GPU', maAktif: 315, kam: 1.64, ket: 'Layar besar 6,7" · Baterai super awet harian',
      varian: [[6, 128, 17999000], [6, 256, 20999000], [6, 512, 24999000]] },
    { seriId: 'iphone14pro', merek: 'Apple', nama: 'iPhone 14 Pro', tahun: 2022, bln: 9, mah: 3200, watt: 23, port: 'lightning', chip: 'Apple A16 Bionic (4nm)', maAktif: 325, kam: 1.82, ket: 'Dynamic Island · Kamera 48 MP · Always-On 120Hz',
      varian: [[6, 128, 19999000], [6, 256, 22999000], [6, 512, 26999000], [6, 1024, 30999000]] },
    { seriId: 'iphone14pm', merek: 'Apple', nama: 'iPhone 14 Pro Max', tahun: 2022, bln: 9, mah: 4323, watt: 27, port: 'lightning', chip: 'Apple A16 Bionic (4nm)', maAktif: 335, kam: 1.86, ket: 'OLED 6,7" Dynamic Island · 48 MP ProRAW · Always-On',
      varian: [[6, 128, 21999000], [6, 256, 24999000], [6, 512, 28999000], [6, 1024, 32999000]] },
    { seriId: 'iphone15', merek: 'Apple', nama: 'iPhone 15', tahun: 2023, bln: 9, mah: 3349, watt: 20, port: 'typec', chip: 'Apple A16 Bionic (4nm)', maAktif: 310, kam: 1.72, ket: 'Dynamic Island · Kamera 48 MP · Port USB-C pertama',
      varian: [[6, 128, 16499000, 'iphone15'], [6, 256, 19499000], [6, 512, 23499000]] },
    { seriId: 'iphone15plus', merek: 'Apple', nama: 'iPhone 15 Plus', tahun: 2023, bln: 9, mah: 4383, watt: 20, port: 'typec', chip: 'Apple A16 Bionic (4nm)', maAktif: 315, kam: 1.74, ket: 'OLED 6,7" Dynamic Island · 48 MP · USB-C',
      varian: [[6, 128, 18499000], [6, 256, 21499000], [6, 512, 25499000]] },
    { seriId: 'iphone15pro', merek: 'Apple', nama: 'iPhone 15 Pro', tahun: 2023, bln: 9, mah: 3274, watt: 25, port: 'typec', chip: 'Apple A17 Pro (3nm)', maAktif: 335, kam: 1.92, ket: 'Titanium Grade 5 · Action Button · USB-C 10Gbps',
      varian: [[8, 128, 20999000], [8, 256, 23999000], [8, 512, 27999000], [8, 1024, 31999000]] },
    { seriId: 'iphone15pm', merek: 'Apple', nama: 'iPhone 15 Pro Max', tahun: 2023, bln: 9, mah: 4422, watt: 27, port: 'typec', chip: 'Apple A17 Pro (3nm)', maAktif: 345, kam: 1.98, ket: 'Titanium 6,7" · 5× Tetraprism Zoom · ProRes Log',
      varian: [[8, 256, 24999000, 'iphone15pm'], [8, 512, 29999000], [8, 1024, 33999000]] },
    { seriId: 'iphone16', merek: 'Apple', nama: 'iPhone 16', tahun: 2024, bln: 9, mah: 3561, watt: 25, port: 'typec', chip: 'Apple A18 (3nm)', maAktif: 300, kam: 1.82, ket: 'Camera Control · Apple Intelligence · 48 MP Fusion',
      varian: [[8, 128, 14999000], [8, 256, 17499000], [8, 512, 21999000]] },
    { seriId: 'iphone16plus', merek: 'Apple', nama: 'iPhone 16 Plus', tahun: 2024, bln: 9, mah: 4674, watt: 25, port: 'typec', chip: 'Apple A18 (3nm)', maAktif: 305, kam: 1.84, ket: 'OLED 6,7" · Camera Control · Baterai super panjang',
      varian: [[8, 128, 16999000], [8, 256, 19499000], [8, 512, 23999000]] },
    { seriId: 'iphone16pro', merek: 'Apple', nama: 'iPhone 16 Pro', tahun: 2024, bln: 9, mah: 3582, watt: 30, port: 'typec', chip: 'Apple A18 Pro (3nm)', maAktif: 325, kam: 2.04, ket: 'OLED 6,3" 120Hz · 4K 120fps Dolby Vision · 5× Zoom',
      varian: [[8, 128, 18499000], [8, 256, 21499000], [8, 512, 25999000], [8, 1024, 30499000]] },
    { seriId: 'iphone16pm', merek: 'Apple', nama: 'iPhone 16 Pro Max', tahun: 2024, bln: 9, mah: 4685, watt: 30, port: 'typec', chip: 'Apple A18 Pro (3nm)', maAktif: 335, kam: 2.12, ket: 'OLED 6,9" Titanium · 48 MP Ultrawide + 5× Zoom · 4K120',
      varian: [[8, 256, 22499000], [8, 512, 27999000], [8, 1024, 32999000]] },
    { seriId: 'iphone16e', merek: 'Apple', nama: 'iPhone 16e', tahun: 2025, bln: 2, mah: 4005, watt: 20, port: 'typec', chip: 'Apple A18 + Modem C1', maAktif: 285, kam: 1.66, ket: 'OLED 6,1" · Modem Apple C1 super hemat baterai · 48 MP',
      varian: [[8, 128, 12499000], [8, 256, 14999000], [8, 512, 18999000]] },
    { seriId: 'iphone17', merek: 'Apple', nama: 'iPhone 17', tahun: 2025, bln: 9, mah: 3750, watt: 30, port: 'typec', chip: 'Apple A19 (3nm)', maAktif: 295, kam: 1.94, ket: 'ProMotion 120Hz · Kamera depan 24 MP · Dual 48 MP',
      varian: [[8, 256, 16999000], [8, 512, 20999000]] },
    { seriId: 'iphoneair', merek: 'Apple', nama: 'iPhone Air', tahun: 2025, bln: 9, mah: 3400, watt: 30, port: 'typec', chip: 'Apple A19 Pro (3nm)', maAktif: 305, kam: 1.96, ket: 'Desain ultra-tipis 5,6 mm Titanium · Layar 6,6" 120Hz',
      varian: [[12, 256, 19499000], [12, 512, 23499000], [12, 1024, 27499000]] },
    { seriId: 'iphone17pro', merek: 'Apple', nama: 'iPhone 17 Pro', tahun: 2025, bln: 9, mah: 4100, watt: 35, port: 'typec', chip: 'Apple A19 Pro (3nm)', maAktif: 320, kam: 2.18, ket: 'Triple 48 MP Pro · Vapor Chamber · 12 GB RAM',
      varian: [[12, 256, 21999000], [12, 512, 25999000], [12, 1024, 29999000]] },
    { seriId: 'iphone17pm', merek: 'Apple', nama: 'iPhone 17 Pro Max', tahun: 2025, bln: 9, mah: 5000, watt: 40, port: 'typec', chip: 'Apple A19 Pro (3nm)', maAktif: 330, kam: 2.26, ket: 'Triple 48 MP 8× Zoom · Baterai 5.000 mAh · 40W',
      varian: [[12, 256, 23999000], [12, 512, 27999000], [12, 1024, 31999000], [12, 2048, 39999000]] },

    /* ===================== SAMSUNG (SEIN Resmi Indonesia 2019–2026) ===================== */
    { seriId: 'galaxya10s', merek: 'Samsung', nama: 'Galaxy A10s', tahun: 2019, bln: 9, mah: 4000, watt: 10, port: 'microusb', chip: 'Helio P22', maAktif: 450, kam: 0.92, ket: 'Entry Samsung ekonomis · Dual kamera · Fingerprint',
      varian: [[2, 32, 1699000]] },
    { seriId: 'galaxya50s', merek: 'Samsung', nama: 'Galaxy A50s', tahun: 2019, bln: 9, mah: 4000, watt: 15, port: 'typec', chip: 'Exynos 9611', maAktif: 420, kam: 1.16, ket: 'Super AMOLED 6,4" · NFC · Kamera 48 MP',
      varian: [[4, 64, 3899000], [6, 128, 4599000]] },
    { seriId: 'galaxynote10p', merek: 'Samsung', nama: 'Galaxy Note10+', tahun: 2019, bln: 8, mah: 4300, watt: 45, port: 'typec', chip: 'Exynos 9825 (7nm)', maAktif: 455, kam: 1.54, ket: 'Dynamic AMOLED 6,8" · S-Pen Air Actions · 45W',
      varian: [[12, 256, 16499000], [12, 512, 18999000]] },
    { seriId: 'galaxya51', merek: 'Samsung', nama: 'Galaxy A51', tahun: 2020, bln: 1, mah: 4000, watt: 15, port: 'typec', chip: 'Exynos 9611', maAktif: 415, kam: 1.22, ket: 'Super AMOLED Infinity-O · Quad 48 MP · NFC',
      varian: [[6, 128, 4399000], [8, 128, 4699000]] },
    { seriId: 'galaxya71', merek: 'Samsung', nama: 'Galaxy A71', tahun: 2020, bln: 1, mah: 4500, watt: 25, port: 'typec', chip: 'Snapdragon 730', maAktif: 410, kam: 1.28, ket: 'Super AMOLED+ 6,7" · Kamera 64 MP · 25W',
      varian: [[8, 128, 6099000]] },
    { seriId: 'galaxys20', merek: 'Samsung', nama: 'Galaxy S20', tahun: 2020, bln: 2, mah: 4000, watt: 25, port: 'typec', chip: 'Exynos 990', maAktif: 465, kam: 1.56, ket: 'Dynamic AMOLED 2X 120Hz · Video 8K · IP68',
      varian: [[8, 128, 12999000]] },
    { seriId: 'galaxys20p', merek: 'Samsung', nama: 'Galaxy S20+', tahun: 2020, bln: 2, mah: 4500, watt: 25, port: 'typec', chip: 'Exynos 990', maAktif: 475, kam: 1.60, ket: 'AMOLED 6,7" 120Hz · 30× Space Zoom · IP68',
      varian: [[8, 128, 14499000]] },
    { seriId: 'galaxys20u', merek: 'Samsung', nama: 'Galaxy S20 Ultra', tahun: 2020, bln: 2, mah: 5000, watt: 45, port: 'typec', chip: 'Exynos 990', maAktif: 500, kam: 1.72, ket: '108 MP · 100× Space Zoom pertama · 120Hz · 45W',
      varian: [[12, 128, 18499000]] },
    { seriId: 'galaxynote20u', merek: 'Samsung', nama: 'Galaxy Note20 Ultra', tahun: 2020, bln: 8, mah: 4500, watt: 25, port: 'typec', chip: 'Exynos 990', maAktif: 485, kam: 1.76, ket: 'S-Pen 9ms · Laser AF 108 MP · Dynamic AMOLED 6,9"',
      varian: [[8, 256, 17999000], [8, 512, 19999000]] },
    { seriId: 'galaxys20fe', merek: 'Samsung', nama: 'Galaxy S20 FE', tahun: 2020, bln: 10, mah: 4500, watt: 25, port: 'typec', chip: 'Exynos 990 / SD865', maAktif: 440, kam: 1.50, ket: 'Fan Edition 120Hz · IP68 · Telephoto 3×',
      varian: [[8, 128, 9999000], [8, 256, 10999000]] },
    { seriId: 'galaxys21', merek: 'Samsung', nama: 'Galaxy S21 5G', tahun: 2021, bln: 1, mah: 4000, watt: 25, port: 'typec', chip: 'Exynos 2100 (5nm)', maAktif: 450, kam: 1.66, ket: 'Dynamic AMOLED 2X 120Hz · Contour Cut · 5G',
      varian: [[8, 128, 12999000], [8, 256, 13999000]] },
    { seriId: 'galaxys21p', merek: 'Samsung', nama: 'Galaxy S21+ 5G', tahun: 2021, bln: 1, mah: 4800, watt: 25, port: 'typec', chip: 'Exynos 2100 (5nm)', maAktif: 460, kam: 1.68, ket: 'Layar 6,7" 120Hz · 64 MP Telephoto · 5G',
      varian: [[8, 128, 15999000], [8, 256, 16999000]] },
    { seriId: 'galaxys21u', merek: 'Samsung', nama: 'Galaxy S21 Ultra 5G', tahun: 2021, bln: 1, mah: 5000, watt: 25, port: 'typec', chip: 'Exynos 2100 (5nm)', maAktif: 480, kam: 1.84, ket: 'Dual Telephoto 3× & 10× · 108 MP · Support S-Pen',
      varian: [[12, 128, 18999000], [12, 256, 19999000], [16, 512, 21999000]] },
    { seriId: 'galaxya52', merek: 'Samsung', nama: 'Galaxy A52', tahun: 2021, bln: 3, mah: 4500, watt: 25, port: 'typec', chip: 'Snapdragon 720G', maAktif: 405, kam: 1.32, ket: 'Super AMOLED 90Hz · Kamera 64 MP OIS · IP67',
      varian: [[8, 128, 4999000], [8, 256, 5399000]] },
    { seriId: 'galaxyzflip3', merek: 'Samsung', nama: 'Galaxy Z Flip3 5G', tahun: 2021, bln: 8, mah: 3300, watt: 15, port: 'typec', chip: 'Snapdragon 888', maAktif: 470, kam: 1.56, ket: 'Lipat clamshell IPX8 tahan air · 120Hz',
      varian: [[8, 128, 14999000], [8, 256, 15999000]] },
    { seriId: 'galaxyzfold3', merek: 'Samsung', nama: 'Galaxy Z Fold3 5G', tahun: 2021, bln: 8, mah: 4400, watt: 25, port: 'typec', chip: 'Snapdragon 888', maAktif: 520, kam: 1.66, ket: 'Layar lipat 7,6" · Under-Display Camera · S-Pen',
      varian: [[12, 256, 24999000], [12, 512, 26999000]] },
    { seriId: 'galaxys22', merek: 'Samsung', nama: 'Galaxy S22 5G', tahun: 2022, bln: 2, mah: 3700, watt: 25, port: 'typec', chip: 'Snapdragon 8 Gen 1', maAktif: 465, kam: 1.72, ket: 'Compact 6,1" · Nightography 50 MP · Armor Aluminum',
      varian: [[8, 128, 11999000], [8, 256, 12999000]] },
    { seriId: 'galaxys22u', merek: 'Samsung', nama: 'Galaxy S22 Ultra 5G', tahun: 2022, bln: 2, mah: 5000, watt: 45, port: 'typec', chip: 'Snapdragon 8 Gen 1', maAktif: 495, kam: 1.92, ket: 'Built-in S-Pen pertama seri S · 108 MP · 100× Zoom',
      varian: [[8, 128, 17999000], [12, 256, 18999000], [12, 512, 20999000]] },
    { seriId: 'galaxya53', merek: 'Samsung', nama: 'Galaxy A53 5G', tahun: 2022, bln: 3, mah: 5000, watt: 25, port: 'typec', chip: 'Exynos 1280 (5nm)', maAktif: 405, kam: 1.38, ket: 'Super AMOLED 120Hz · OIS 64 MP · IP67',
      varian: [[8, 128, 5999000], [8, 256, 6499000]] },
    { seriId: 'galaxys23', merek: 'Samsung', nama: 'Galaxy S23 5G', tahun: 2023, bln: 2, mah: 3900, watt: 25, port: 'typec', chip: 'Snapdragon 8 Gen 2 for Galaxy', maAktif: 415, kam: 1.78, ket: 'Chip super irit 4nm · Compact 6,1" 120Hz · IP68',
      varian: [[8, 128, 12999000], [8, 256, 13999000, 'galaxys23']] },
    { seriId: 'galaxys23u', merek: 'Samsung', nama: 'Galaxy S23 Ultra 5G', tahun: 2023, bln: 2, mah: 5000, watt: 45, port: 'typec', chip: 'Snapdragon 8 Gen 2 for Galaxy', maAktif: 450, kam: 2.02, ket: 'Kamera 200 MP · 10× Optical Zoom · S-Pen · 45W',
      varian: [[12, 256, 19999000, 's23ultra'], [12, 512, 21999000], [12, 1024, 25999000]] },
    { seriId: 'galaxya14', merek: 'Samsung', nama: 'Galaxy A14 4G', tahun: 2023, bln: 3, mah: 5000, watt: 15, port: 'typec', chip: 'Helio G80', maAktif: 445, kam: 1.05, ket: 'FHD+ 6,6" · Kamera 50 MP · 5.000 mAh',
      varian: [[4, 128, 2399000, 'galaxya14'], [6, 128, 2699000]] },
    { seriId: 'galaxya34', merek: 'Samsung', nama: 'Galaxy A34 5G', tahun: 2023, bln: 3, mah: 5000, watt: 25, port: 'typec', chip: 'Dimensity 1080', maAktif: 400, kam: 1.32, ket: 'Super AMOLED 120Hz · IP67 · 48 MP OIS',
      varian: [[8, 128, 4999000, 'galaxya34'], [8, 256, 5399000]] },
    { seriId: 'galaxya54', merek: 'Samsung', nama: 'Galaxy A54 5G', tahun: 2023, bln: 3, mah: 5000, watt: 25, port: 'typec', chip: 'Exynos 1380', maAktif: 415, kam: 1.44, ket: 'Kaca belakang · Super AMOLED 120Hz · IP67',
      varian: [[8, 128, 5999000], [8, 256, 6399000, 'galaxya54']] },
    { seriId: 'galaxyzflip5', merek: 'Samsung', nama: 'Galaxy Z Flip5 5G', tahun: 2023, bln: 8, mah: 3700, watt: 25, port: 'typec', chip: 'Snapdragon 8 Gen 2', maAktif: 440, kam: 1.66, ket: 'Flex Window 3,4" · Engsel rapat tanpa celah',
      varian: [[8, 256, 15999000, 'galaxyzflip5'], [8, 512, 17999000]] },
    { seriId: 'galaxya05', merek: 'Samsung', nama: 'Galaxy A05', tahun: 2023, bln: 10, mah: 5000, watt: 25, port: 'typec', chip: 'Helio G85', maAktif: 445, kam: 1.06, ket: 'Entry favorit ojol · 50 MP · 25W',
      varian: [[4, 64, 1499000], [4, 128, 1699000, 'galaxya05'], [6, 128, 1899000]] },
    { seriId: 'galaxys24', merek: 'Samsung', nama: 'Galaxy S24 5G', tahun: 2024, bln: 1, mah: 4000, watt: 25, port: 'typec', chip: 'Exynos 2400 (4nm)', maAktif: 420, kam: 1.84, ket: 'Galaxy AI · LTPO 120Hz · Update OS 7 Tahun',
      varian: [[8, 256, 13999000], [8, 512, 15999000]] },
    { seriId: 'galaxys24u', merek: 'Samsung', nama: 'Galaxy S24 Ultra 5G', tahun: 2024, bln: 1, mah: 5000, watt: 45, port: 'typec', chip: 'Snapdragon 8 Gen 3 for Galaxy', maAktif: 455, kam: 2.12, ket: 'Titanium · Layar Anti-Refleksi · Galaxy AI · 200 MP',
      varian: [[12, 256, 21999000], [12, 512, 23999000], [12, 1024, 27999000]] },
    { seriId: 'galaxya55', merek: 'Samsung', nama: 'Galaxy A55 5G', tahun: 2024, bln: 3, mah: 5000, watt: 25, port: 'typec', chip: 'Exynos 1480 (4nm)', maAktif: 395, kam: 1.50, ket: 'Frame Aluminium · Knox Vault · IP67 · 120Hz',
      varian: [[8, 128, 5999000], [8, 256, 6499000], [12, 256, 6899000]] },
    { seriId: 'galaxyzfold6', merek: 'Samsung', nama: 'Galaxy Z Fold6 5G', tahun: 2024, bln: 7, mah: 4400, watt: 25, port: 'typec', chip: 'Snapdragon 8 Gen 3', maAktif: 485, kam: 1.88, ket: 'Layar lipat 7,6" super ringan 239g · Galaxy AI',
      varian: [[12, 256, 26499000], [12, 512, 28499000], [12, 1024, 31999000]] },
    { seriId: 'galaxys25', merek: 'Samsung', nama: 'Galaxy S25 5G', tahun: 2025, bln: 1, mah: 4000, watt: 25, port: 'typec', chip: 'Snapdragon 8 Elite (3nm)', maAktif: 400, kam: 1.90, ket: '12 GB RAM standar · Compact 6,2" · Galaxy AI',
      varian: [[12, 256, 14999000], [12, 512, 16999000]] },
    { seriId: 'galaxys25u', merek: 'Samsung', nama: 'Galaxy S25 Ultra 5G', tahun: 2025, bln: 1, mah: 5000, watt: 45, port: 'typec', chip: 'Snapdragon 8 Elite for Galaxy', maAktif: 440, kam: 2.22, ket: 'Titanium 6,9" · 200 MP + 50 MP UW · S-Pen · 45W',
      varian: [[12, 256, 22999000], [12, 512, 24999000], [12, 1024, 28999000]] },
    { seriId: 'galaxya56', merek: 'Samsung', nama: 'Galaxy A56 5G', tahun: 2025, bln: 3, mah: 5000, watt: 45, port: 'typec', chip: 'Exynos 1580 (4nm)', maAktif: 390, kam: 1.56, ket: 'Awesome Intelligence · Fast Charging 45W · IP67',
      varian: [[8, 128, 6199000], [8, 256, 6699000], [12, 256, 7199000]] },
    { seriId: 'galaxys26u', merek: 'Samsung', nama: 'Galaxy S26 Ultra 5G', tahun: 2026, bln: 1, mah: 5500, watt: 60, port: 'typec', chip: 'Snapdragon 8 Elite Gen 5', maAktif: 450, kam: 2.30, ket: '5.500 mAh Si/C · 60W · Quad Camera 200 MP Pro',
      varian: [[12, 256, 23499000], [16, 512, 26499000], [16, 1024, 30499000]] },

    /* ===================== XIAOMI (Xiaomi · Redmi · POCO Resmi Indonesia 2019–2026) ===================== */
    { seriId: 'redmi8', merek: 'Xiaomi', nama: 'Redmi 8', tahun: 2019, bln: 12, mah: 5000, watt: 18, port: 'typec', chip: 'Snapdragon 439', maAktif: 440, kam: 0.96, ket: 'HP Starter 2020 · Baterai 5.000 mAh · USB-C 18W',
      varian: [[3, 32, 1699000], [4, 64, 1749000, 'redmi8']] },
    { seriId: 'redminote8', merek: 'Xiaomi', nama: 'Redmi Note 8', tahun: 2019, bln: 10, mah: 4000, watt: 18, port: 'typec', chip: 'Snapdragon 665', maAktif: 430, kam: 1.15, ket: 'Quad 48 MP · Gorilla Glass 5 · Favorit 2019/2020',
      varian: [[3, 32, 1999000], [4, 64, 2199000], [6, 128, 2799000]] },
    { seriId: 'redminote8p', merek: 'Xiaomi', nama: 'Redmi Note 8 Pro', tahun: 2019, bln: 10, mah: 4500, watt: 18, port: 'typec', chip: 'Helio G90T', maAktif: 470, kam: 1.24, ket: '64 MP Quad · NFC · LiquidCool Gaming',
      varian: [[6, 64, 2999000], [6, 128, 3399000]] },
    { seriId: 'mi10', merek: 'Xiaomi', nama: 'Xiaomi Mi 10 5G', tahun: 2020, bln: 5, mah: 4780, watt: 30, port: 'typec', chip: 'Snapdragon 865', maAktif: 445, kam: 1.62, ket: '108 MP OIS 8K · Curved AMOLED 90Hz · Stereo',
      varian: [[8, 256, 9999000]] },
    { seriId: 'redminote9p', merek: 'Xiaomi', nama: 'Redmi Note 9 Pro', tahun: 2020, bln: 6, mah: 5020, watt: 30, port: 'typec', chip: 'Snapdragon 720G', maAktif: 410, kam: 1.28, ket: 'Jawara mid-range 2020 · 64 MP · NFC · 30W',
      varian: [[6, 64, 3499000], [8, 128, 3899000]] },
    { seriId: 'pocof2pro', merek: 'Xiaomi', nama: 'POCO F2 Pro', tahun: 2020, bln: 7, mah: 4700, watt: 30, port: 'typec', chip: 'Snapdragon 865', maAktif: 445, kam: 1.48, ket: 'Flagship Killer 2020 · Layar penuh Pop-up Camera',
      varian: [[6, 128, 6999000], [8, 256, 7999000]] },
    { seriId: 'pocox3nfc', merek: 'Xiaomi', nama: 'POCO X3 NFC', tahun: 2020, bln: 10, mah: 5160, watt: 33, port: 'typec', chip: 'Snapdragon 732G', maAktif: 420, kam: 1.32, ket: '120Hz termurah 2020 · Sony IMX682 64 MP · 33W',
      varian: [[6, 64, 3099000], [8, 128, 3499000]] },
    { seriId: 'redminote10p', merek: 'Xiaomi', nama: 'Redmi Note 10 Pro', tahun: 2021, bln: 3, mah: 5020, watt: 33, port: 'typec', chip: 'Snapdragon 732G', maAktif: 415, kam: 1.44, ket: 'AMOLED 120Hz · 108 MP · Raja mid-range 2021',
      varian: [[6, 64, 3499000], [8, 128, 3899000]] },
    { seriId: 'pocox3pro', merek: 'Xiaomi', nama: 'POCO X3 Pro', tahun: 2021, bln: 4, mah: 5160, watt: 33, port: 'typec', chip: 'Snapdragon 860', maAktif: 470, kam: 1.26, ket: 'Chipset kelas flagship harga 3 jutaan · UFS 3.1',
      varian: [[6, 128, 3499000], [8, 256, 3999000]] },
    { seriId: 'pocof3', merek: 'Xiaomi', nama: 'POCO F3 5G', tahun: 2021, bln: 4, mah: 4520, watt: 33, port: 'typec', chip: 'Snapdragon 870 (7nm)', maAktif: 430, kam: 1.42, ket: 'AMOLED E4 120Hz · SD 870 super stabil',
      varian: [[6, 128, 4999000], [8, 256, 5499000]] },
    { seriId: 'xiaomi11tp', merek: 'Xiaomi', nama: 'Xiaomi 11T Pro', tahun: 2021, bln: 11, mah: 5000, watt: 120, port: 'typec', chip: 'Snapdragon 888', maAktif: 485, kam: 1.66, ket: 'HyperCharge 120W pertama Xiaomi Indo · 108 MP · Harman Kardon',
      varian: [[8, 256, 6999000], [12, 256, 7499000]] },
    { seriId: 'redminote11', merek: 'Xiaomi', nama: 'Redmi Note 11', tahun: 2022, bln: 3, mah: 5000, watt: 33, port: 'typec', chip: 'Snapdragon 680 (6nm)', maAktif: 380, kam: 1.18, ket: 'AMOLED 90Hz · SD 680 sangat irit baterai · 33W',
      varian: [[4, 128, 2599000], [6, 128, 2899000]] },
    { seriId: 'xiaomi12pro', merek: 'Xiaomi', nama: 'Xiaomi 12 Pro', tahun: 2022, bln: 4, mah: 4600, watt: 120, port: 'typec', chip: 'Snapdragon 8 Gen 1', maAktif: 490, kam: 1.82, ket: 'Triple 50 MP Pro · LTPO 2K · 120W HyperCharge',
      varian: [[12, 256, 12999000]] },
    { seriId: 'pocof4', merek: 'Xiaomi', nama: 'POCO F4 5G', tahun: 2022, bln: 6, mah: 4500, watt: 67, port: 'typec', chip: 'Snapdragon 870', maAktif: 430, kam: 1.50, ket: 'Kamera 64 MP OIS · AMOLED Dolby Vision · 67W',
      varian: [[6, 128, 5199000], [8, 256, 5699000]] },
    { seriId: 'redmi12c', merek: 'Xiaomi', nama: 'Redmi 12C', tahun: 2023, bln: 3, mah: 5000, watt: 10, port: 'microusb', chip: 'Helio G85', maAktif: 455, kam: 1.0, ket: 'Entry murah meriah 50 MP · Baterai 5.000 mAh',
      varian: [[3, 32, 1399000], [4, 64, 1599000, 'redmi12c'], [4, 128, 1799000]] },
    { seriId: 'redminote12p', merek: 'Xiaomi', nama: 'Redmi Note 12 Pro 5G', tahun: 2023, bln: 3, mah: 5000, watt: 67, port: 'typec', chip: 'Dimensity 1080', maAktif: 410, kam: 1.44, ket: 'Sony IMX766 OIS · P-OLED 120Hz · 67W',
      varian: [[8, 256, 4599000, 'redminote12p']] },
    { seriId: 'pocof5', merek: 'Xiaomi', nama: 'POCO F5', tahun: 2023, bln: 6, mah: 5000, watt: 67, port: 'typec', chip: 'Snapdragon 7+ Gen 2 (4nm)', maAktif: 410, kam: 1.48, ket: 'Performa monster harga 4–5jt · 67W · OIS',
      varian: [[8, 256, 4999000], [12, 256, 5499000]] },
    { seriId: 'xiaomi13t', merek: 'Xiaomi', nama: 'Xiaomi 13T Leica', tahun: 2023, bln: 10, mah: 5000, watt: 67, port: 'typec', chip: 'Dimensity 8200-Ultra', maAktif: 425, kam: 1.78, ket: 'Lensa Leica termurah resmi Indo · IP68 · 144Hz',
      varian: [[12, 256, 6499000]] },
    { seriId: 'pocox6pro', merek: 'Xiaomi', nama: 'POCO X6 Pro 5G', tahun: 2024, bln: 2, mah: 5000, watt: 67, port: 'typec', chip: 'Dimensity 8300-Ultra', maAktif: 445, kam: 1.46, ket: 'AMOLED 1.5K 120Hz · UFS 4.0 · Raja gaming 4 jutaan',
      varian: [[12, 512, 4999000]] },
    { seriId: 'redminote13pp', merek: 'Xiaomi', nama: 'Redmi Note 13 Pro+ 5G', tahun: 2024, bln: 2, mah: 5000, watt: 120, port: 'typec', chip: 'Dimensity 7200-Ultra', maAktif: 420, kam: 1.66, ket: 'Curved AMOLED 1.5K · 200 MP OIS · IP68 · 120W',
      varian: [[12, 512, 5999000]] },
    { seriId: 'xiaomi14', merek: 'Xiaomi', nama: 'Xiaomi 14 Leica', tahun: 2024, bln: 3, mah: 4610, watt: 90, port: 'typec', chip: 'Snapdragon 8 Gen 3', maAktif: 440, kam: 2.02, ket: 'Flagship compact 6,36" · Leica Summilux · 90W',
      varian: [[12, 256, 11999000]] },
    { seriId: 'pocof6', merek: 'Xiaomi', nama: 'POCO F6', tahun: 2024, bln: 7, mah: 5000, watt: 90, port: 'typec', chip: 'Snapdragon 8s Gen 3', maAktif: 450, kam: 1.54, ket: 'Flagship killer 2024 · 90W · Layar 1.5K',
      varian: [[8, 256, 4999000], [12, 512, 5699000]] },
    { seriId: 'xiaomi14tp', merek: 'Xiaomi', nama: 'Xiaomi 14T Pro Leica', tahun: 2024, bln: 10, mah: 5000, watt: 120, port: 'typec', chip: 'Dimensity 9300+', maAktif: 470, kam: 1.96, ket: 'Leica Summilux · Wireless 50W · 120W HyperCharge',
      varian: [[12, 256, 8499000], [12, 512, 8999000]] },
    { seriId: 'redminote14pp', merek: 'Xiaomi', nama: 'Redmi Note 14 Pro+ 5G', tahun: 2025, bln: 1, mah: 5110, watt: 120, port: 'typec', chip: 'Snapdragon 7s Gen 3', maAktif: 410, kam: 1.72, ket: '200 MP OIS · IP68 All-Star Armor · 120W',
      varian: [[8, 256, 5499000], [12, 512, 5999000]] },
    { seriId: 'pocox7pro', merek: 'Xiaomi', nama: 'POCO X7 Pro 5G', tahun: 2025, bln: 2, mah: 6000, watt: 90, port: 'typec', chip: 'Dimensity 8400-Ultra', maAktif: 445, kam: 1.56, ket: '6.000 mAh Si/C · IP68 · 90W · Monster 4–5jt',
      varian: [[12, 512, 4999000]] },
    { seriId: 'xiaomi15u', merek: 'Xiaomi', nama: 'Xiaomi 15 Ultra Leica', tahun: 2025, bln: 3, mah: 5410, watt: 90, port: 'typec', chip: 'Snapdragon 8 Elite (3nm)', maAktif: 475, kam: 2.32, ket: 'Sensor 1 inci + Periscope 200 MP Leica · 90W',
      varian: [[16, 512, 16999000], [16, 1024, 19999000]] },
    { seriId: 'pocof7u', merek: 'Xiaomi', nama: 'POCO F7 Ultra', tahun: 2025, bln: 4, mah: 5300, watt: 120, port: 'typec', chip: 'Snapdragon 8 Elite (3nm)', maAktif: 485, kam: 1.88, ket: 'POCO Ultra pertama · SD 8 Elite · 120W + Wireless 50W',
      varian: [[12, 256, 9999000], [16, 512, 10999000]] },
    { seriId: 'xiaomi16pro', merek: 'Xiaomi', nama: 'Xiaomi 16 Pro Leica', tahun: 2026, bln: 3, mah: 6600, watt: 120, port: 'typec', chip: 'Snapdragon 8 Elite Gen 5', maAktif: 490, kam: 2.24, ket: '6.600 mAh Si/C · Triple 50 MP Leica · 120W',
      varian: [[12, 256, 14999000], [16, 512, 16499000, 'xiaomi16pro']] },

    /* ===================== OPPO (Resmi Indonesia 2019–2026) ===================== */
    { seriId: 'oppoa5_2020', merek: 'OPPO', nama: 'OPPO A5 2020', tahun: 2019, bln: 9, mah: 5000, watt: 10, port: 'typec', chip: 'Snapdragon 665', maAktif: 425, kam: 1.05, ket: 'Baterai 5.000 mAh · Dual Stereo · Quad Camera',
      varian: [[3, 64, 2399000], [4, 128, 2999000]] },
    { seriId: 'opporeno3', merek: 'OPPO', nama: 'OPPO Reno3', tahun: 2020, bln: 3, mah: 4025, watt: 20, port: 'typec', chip: 'Helio P90', maAktif: 415, kam: 1.28, ket: 'AMOLED 6,4" · Selfie 44 MP · VOOC 3.0 20W',
      varian: [[8, 128, 5199000]] },
    { seriId: 'oppofindx2p', merek: 'OPPO', nama: 'OPPO Find X2 Pro', tahun: 2020, bln: 3, mah: 4260, watt: 65, port: 'typec', chip: 'Snapdragon 865', maAktif: 465, kam: 1.72, ket: 'QHD+ 120Hz · Periscope 5× · SuperVOOC 2.0 65W',
      varian: [[12, 512, 17999000]] },
    { seriId: 'opporeno4', merek: 'OPPO', nama: 'OPPO Reno4', tahun: 2020, bln: 8, mah: 4015, watt: 30, port: 'typec', chip: 'Snapdragon 720G', maAktif: 405, kam: 1.32, ket: 'AI Color Portrait · Super tipis 7,7 mm · VOOC 30W',
      varian: [[8, 128, 4999000]] },
    { seriId: 'opporeno5', merek: 'OPPO', nama: 'OPPO Reno5', tahun: 2021, bln: 1, mah: 4310, watt: 50, port: 'typec', chip: 'Snapdragon 720G', maAktif: 405, kam: 1.38, ket: 'AMOLED 90Hz · Dual-View Video · 50W Flash Charge',
      varian: [[8, 128, 4999000]] },
    { seriId: 'oppofindx3p', merek: 'OPPO', nama: 'OPPO Find X3 Pro 5G', tahun: 2021, bln: 6, mah: 4500, watt: 65, port: 'typec', chip: 'Snapdragon 888', maAktif: 480, kam: 1.82, ket: '1 Billion Colour Display · Microlens 60× · 65W',
      varian: [[12, 256, 15999000]] },
    { seriId: 'oppofindx5p', merek: 'OPPO', nama: 'OPPO Find X5 Pro 5G', tahun: 2022, bln: 6, mah: 5000, watt: 80, port: 'typec', chip: 'Snapdragon 8 Gen 1 + MariSilicon X', maAktif: 495, kam: 1.92, ket: 'Keramik · Hasselblad · NPU MariSilicon X · 80W',
      varian: [[12, 256, 14999000]] },
    { seriId: 'opporeno8', merek: 'OPPO', nama: 'OPPO Reno8 5G', tahun: 2022, bln: 8, mah: 4500, watt: 80, port: 'typec', chip: 'Dimensity 1300', maAktif: 425, kam: 1.52, ket: 'Dual Sony Flagship Sensor · SUPERVOOC 80W',
      varian: [[8, 256, 7999000]] },
    { seriId: 'opporeno10', merek: 'OPPO', nama: 'OPPO Reno10 5G', tahun: 2023, bln: 8, mah: 5000, watt: 67, port: 'typec', chip: 'Dimensity 7050', maAktif: 410, kam: 1.48, ket: 'Telephoto Portrait 32 MP · Curved AMOLED · 67W',
      varian: [[8, 256, 5999000, 'opporeno10']] },
    { seriId: 'oppofindn3', merek: 'OPPO', nama: 'OPPO Find N3', tahun: 2023, bln: 10, mah: 4805, watt: 67, port: 'typec', chip: 'Snapdragon 8 Gen 2', maAktif: 475, kam: 2.02, ket: 'Foldable Hasselblad kamera terbaik · 16/512GB · 67W',
      varian: [[16, 512, 29999000]] },
    { seriId: 'opporeno11', merek: 'OPPO', nama: 'OPPO Reno11 5G', tahun: 2024, bln: 1, mah: 5000, watt: 67, port: 'typec', chip: 'Dimensity 7050', maAktif: 405, kam: 1.54, ket: 'Portrait Expert 32 MP Telephoto · 67W SUPERVOOC',
      varian: [[8, 256, 5999000]] },
    { seriId: 'opporeno12p', merek: 'OPPO', nama: 'OPPO Reno12 Pro 5G', tahun: 2024, bln: 7, mah: 5000, watt: 80, port: 'typec', chip: 'Dimensity 7300-Energy', maAktif: 395, kam: 1.66, ket: 'AI Eraser 2.0 · All-Round Armour · 80W',
      varian: [[12, 512, 8999000]] },
    { seriId: 'oppofindx8p', merek: 'OPPO', nama: 'OPPO Find X8 Pro', tahun: 2024, bln: 11, mah: 5910, watt: 80, port: 'typec', chip: 'Dimensity 9400 (3nm)', maAktif: 455, kam: 2.18, ket: 'Dual Periscope Hasselblad 3× & 6× · 5.910 mAh Si/C · IP69',
      varian: [[16, 512, 19999000]] },
    { seriId: 'opporeno13', merek: 'OPPO', nama: 'OPPO Reno13 5G', tahun: 2025, bln: 1, mah: 5600, watt: 80, port: 'typec', chip: 'Dimensity 8350', maAktif: 425, kam: 1.72, ket: 'IP69 Foto Bawah Air · AI Livephoto · 5.600 mAh',
      varian: [[12, 256, 8999000], [12, 512, 9999000]] },
    { seriId: 'oppofindx9', merek: 'OPPO', nama: 'OPPO Find X9 Hasselblad', tahun: 2025, bln: 11, mah: 7000, watt: 80, port: 'typec', chip: 'Dimensity 9500 (3nm)', maAktif: 470, kam: 2.20, ket: '7.000 mAh Si/C · Hasselblad · IP69 · 80W',
      varian: [[12, 512, 15499000, 'oppofindx9'], [16, 512, 17499000]] },

    /* ===================== vivo (Resmi Indonesia 2019–2026) ===================== */
    { seriId: 'vivoy12', merek: 'vivo', nama: 'vivo Y12', tahun: 2019, bln: 6, mah: 5000, watt: 10, port: 'microusb', chip: 'Helio P22', maAktif: 435, kam: 0.96, ket: 'Entry favorit driver · Baterai 5.000 mAh · Triple Cam',
      varian: [[3, 32, 1899000], [3, 64, 2099000]] },
    { seriId: 'vivov19', merek: 'vivo', nama: 'vivo V19', tahun: 2020, bln: 3, mah: 4500, watt: 18, port: 'typec', chip: 'Snapdragon 675', maAktif: 415, kam: 1.26, ket: 'Super AMOLED Ultra O Screen · 48 MP AI Quad',
      varian: [[8, 128, 4299000], [8, 256, 4999000]] },
    { seriId: 'vivox50p', merek: 'vivo', nama: 'vivo X50 Pro', tahun: 2020, bln: 7, mah: 4315, watt: 33, port: 'typec', chip: 'Snapdragon 765G', maAktif: 420, kam: 1.66, ket: 'Gimbal Camera System pertama di dunia · 60× Zoom',
      varian: [[8, 256, 9999000]] },
    { seriId: 'vivov20', merek: 'vivo', nama: 'vivo V20', tahun: 2020, bln: 9, mah: 4000, watt: 33, port: 'typec', chip: 'Snapdragon 720G', maAktif: 405, kam: 1.38, ket: '44 MP Eye Autofocus Selfie · NFC · Super tipis',
      varian: [[8, 128, 4999000]] },
    { seriId: 'vivox60p', merek: 'vivo', nama: 'vivo X60 Pro 5G', tahun: 2021, bln: 4, mah: 4200, watt: 33, port: 'typec', chip: 'Snapdragon 870', maAktif: 430, kam: 1.78, ket: 'Kolaborasi ZEISS pertama vivo · Gimbal 2.0',
      varian: [[12, 256, 9999000]] },
    { seriId: 'vivox70p', merek: 'vivo', nama: 'vivo X70 Pro 5G', tahun: 2021, bln: 10, mah: 4450, watt: 44, port: 'typec', chip: 'Dimensity 1200-vivo', maAktif: 440, kam: 1.88, ket: 'ZEISS T* Coating · Gimbal 3.0 · 44W',
      varian: [[12, 256, 10999000]] },
    { seriId: 'vivox80p', merek: 'vivo', nama: 'vivo X80 Pro 5G', tahun: 2022, bln: 7, mah: 4700, watt: 80, port: 'typec', chip: 'Snapdragon 8 Gen 1 + V1+', maAktif: 485, kam: 2.00, ket: 'ZEISS Cinema · Chip V1+ · Ultrasonic 3D Fingerprint · 80W',
      varian: [[12, 256, 15999000]] },
    { seriId: 'vivov25p', merek: 'vivo', nama: 'vivo V25 Pro 5G', tahun: 2022, bln: 9, mah: 4830, watt: 66, port: 'typec', chip: 'Dimensity 1300', maAktif: 420, kam: 1.54, ket: 'Color Changing Glass · 64 MP OIS · 66W',
      varian: [[12, 256, 8999000]] },
    { seriId: 'vivov27', merek: 'vivo', nama: 'vivo V27 5G', tahun: 2023, bln: 3, mah: 4600, watt: 66, port: 'typec', chip: 'Dimensity 7200 (4nm)', maAktif: 395, kam: 1.52, ket: 'Aura Light Portrait · Sony IMX766V · 66W',
      varian: [[8, 256, 5999000, 'vivov27']] },
    { seriId: 'vivov29', merek: 'vivo', nama: 'vivo V29 5G', tahun: 2023, bln: 9, mah: 4600, watt: 80, port: 'typec', chip: 'Snapdragon 778G', maAktif: 400, kam: 1.58, ket: 'Aura Light 2.0 · Curved 1.5K AMOLED · 80W',
      varian: [[8, 256, 5999000], [12, 512, 6999000, 'vivov29']] },
    { seriId: 'vivov30p', merek: 'vivo', nama: 'vivo V30 Pro ZEISS', tahun: 2024, bln: 2, mah: 5000, watt: 80, port: 'typec', chip: 'Dimensity 8200', maAktif: 420, kam: 1.82, ket: 'V-Series pertama ber-lensa ZEISS Triple 50 MP · 80W',
      varian: [[12, 512, 8999000]] },
    { seriId: 'vivox100p', merek: 'vivo', nama: 'vivo X100 Pro ZEISS', tahun: 2024, bln: 6, mah: 5400, watt: 100, port: 'typec', chip: 'Dimensity 9300 + V3', maAktif: 470, kam: 2.16, ket: 'ZEISS APO Floating Telephoto · Sensor 1 inci · 100W',
      varian: [[16, 512, 16999000]] },
    { seriId: 'vivov40', merek: 'vivo', nama: 'vivo V40 5G ZEISS', tahun: 2024, bln: 9, mah: 5500, watt: 80, port: 'typec', chip: 'Snapdragon 7 Gen 3', maAktif: 405, kam: 1.72, ket: '5.500 mAh tipis 7,58 mm · IP68/IP69 · ZEISS',
      varian: [[8, 256, 6499000], [12, 256, 6999000], [12, 512, 7999000]] },
    { seriId: 'vivox200p', merek: 'vivo', nama: 'vivo X200 Pro ZEISS', tahun: 2025, bln: 1, mah: 6000, watt: 90, port: 'typec', chip: 'Dimensity 9400 + V3+', maAktif: 465, kam: 2.28, ket: '200 MP ZEISS APO Telephoto · 6.000 mAh Si/C · IP69',
      varian: [[16, 512, 17999000]] },
    { seriId: 'vivov50', merek: 'vivo', nama: 'vivo V50 5G ZEISS', tahun: 2025, bln: 3, mah: 6000, watt: 90, port: 'typec', chip: 'Snapdragon 7 Gen 3', maAktif: 405, kam: 1.78, ket: '6.000 mAh BlueVolt · IP68/IP69 · ZEISS 50 MP',
      varian: [[8, 256, 6499000], [12, 256, 6999000], [12, 512, 7999000]] },
    { seriId: 'vivox300', merek: 'vivo', nama: 'vivo X300 ZEISS', tahun: 2026, bln: 4, mah: 6200, watt: 90, port: 'typec', chip: 'Dimensity 9500 (3nm)', maAktif: 465, kam: 2.18, ket: 'Compact ZEISS 6,3" · 6.200 mAh · 90W',
      varian: [[12, 512, 13999000, 'vivox300']] },

    /* ===================== iQOO (Resmi Indonesia Mulai Des 2022–2026) ===================== */
    { seriId: 'iqoo11', merek: 'iQOO', nama: 'iQOO 11 5G', tahun: 2022, bln: 12, mah: 5000, watt: 120, port: 'typec', chip: 'Snapdragon 8 Gen 2', maAktif: 460, kam: 1.76, ket: 'Snapdragon 8 Gen 2 pertama di Indonesia · 2K 144Hz · 120W',
      varian: [[16, 256, 10999000]] },
    { seriId: 'iqooz7', merek: 'iQOO', nama: 'iQOO Z7 5G', tahun: 2023, bln: 4, mah: 5000, watt: 120, port: 'typec', chip: 'Snapdragon 782G', maAktif: 415, kam: 1.38, ket: 'FlashCharge 120W termurah 2023 · 64 MP OIS',
      varian: [[8, 128, 4299000], [12, 256, 4899000]] },
    { seriId: 'iqoo12', merek: 'iQOO', nama: 'iQOO 12 5G', tahun: 2023, bln: 12, mah: 5000, watt: 120, port: 'typec', chip: 'Snapdragon 8 Gen 3', maAktif: 470, kam: 1.94, ket: 'Snapdragon 8 Gen 3 pertama Indo · Periscope 64 MP · 120W',
      varian: [[16, 512, 10999000]] },
    { seriId: 'iqooz9', merek: 'iQOO', nama: 'iQOO Z9 5G', tahun: 2024, bln: 5, mah: 6000, watt: 80, port: 'typec', chip: 'Snapdragon 7 Gen 3', maAktif: 405, kam: 1.46, ket: '6.000 mAh tipis 7,98 mm · AMOLED 144Hz · 80W',
      varian: [[8, 128, 3999000], [8, 256, 4299000, 'iqooz9_5g'], [12, 256, 4699000]] },
    { seriId: 'iqoo13', merek: 'iQOO', nama: 'iQOO 13 5G', tahun: 2024, bln: 11, mah: 6150, watt: 120, port: 'typec', chip: 'Snapdragon 8 Elite (3nm)', maAktif: 485, kam: 1.96, ket: 'SD 8 Elite pertama Indo · 6.150 mAh · Halo Light · 120W',
      varian: [[12, 256, 9999000], [16, 512, 11999000, 'iqoo13_5g']] },
    { seriId: 'iqooz10', merek: 'iQOO', nama: 'iQOO Z10 5G', tahun: 2025, bln: 6, mah: 7300, watt: 90, port: 'typec', chip: 'Snapdragon 7s Gen 3', maAktif: 400, kam: 1.48, ket: 'Baterai raksasa 7.300 mAh paling tipis · 90W',
      varian: [[8, 128, 3699000], [8, 256, 3999000], [12, 256, 4299000], [12, 512, 4699000]] },
    { seriId: 'iqoo15', merek: 'iQOO', nama: 'iQOO 15 5G', tahun: 2026, bln: 1, mah: 7000, watt: 120, port: 'typec', chip: 'Snapdragon 8 Elite Gen 5', maAktif: 500, kam: 2.02, ket: '2K 144Hz · 7.000 mAh Si/C · 120W FlashCharge',
      varian: [[16, 512, 12999000, 'iqoo15_5g']] },

    /* ===================== realme (Resmi Indonesia 2019–2026) ===================== */
    { seriId: 'realme5i', merek: 'realme', nama: 'realme 5i', tahun: 2020, bln: 1, mah: 5000, watt: 10, port: 'microusb', chip: 'Snapdragon 665', maAktif: 425, kam: 1.04, ket: 'Entry driver 2020 · 5.000 mAh · Quad Camera',
      varian: [[3, 32, 1799000], [4, 64, 1999000], [4, 128, 2299000]] },
    { seriId: 'realme6p', merek: 'realme', nama: 'realme 6 Pro', tahun: 2020, bln: 4, mah: 4300, watt: 30, port: 'typec', chip: 'Snapdragon 720G', maAktif: 410, kam: 1.32, ket: '90Hz Ultra Smooth · 64 MP + 20× Zoom · 30W Dart',
      varian: [[8, 128, 4599000]] },
    { seriId: 'realmex50p', merek: 'realme', nama: 'realme X50 Pro 5G', tahun: 2020, bln: 8, mah: 4200, watt: 65, port: 'typec', chip: 'Snapdragon 865', maAktif: 455, kam: 1.56, ket: 'Flagship 5G pertama realme Indo · SuperDart 65W',
      varian: [[12, 256, 11999000]] },
    { seriId: 'realme8p', merek: 'realme', nama: 'realme 8 Pro', tahun: 2021, bln: 4, mah: 4500, watt: 50, port: 'typec', chip: 'Snapdragon 720G', maAktif: 405, kam: 1.42, ket: '108 MP Ultra Quad · Super AMOLED · 50W SuperDart',
      varian: [[8, 128, 4499000]] },
    { seriId: 'realmegtme', merek: 'realme', nama: 'realme GT Master Edition', tahun: 2021, bln: 8, mah: 4300, watt: 65, port: 'typec', chip: 'Snapdragon 778G', maAktif: 400, kam: 1.44, ket: 'Desain Koper Naoto Fukasawa · 120Hz · 65W',
      varian: [[8, 128, 4999000], [8, 256, 5299000]] },
    { seriId: 'realmegt2p', merek: 'realme', nama: 'realme GT 2 Pro', tahun: 2022, bln: 3, mah: 5000, watt: 65, port: 'typec', chip: 'Snapdragon 8 Gen 1', maAktif: 485, kam: 1.76, ket: 'Layar 2K LTPO · Ultrawide 150° · 65W',
      varian: [[12, 256, 9999000]] },
    { seriId: 'realmec55', merek: 'realme', nama: 'realme C55 NFC', tahun: 2023, bln: 3, mah: 5000, watt: 33, port: 'typec', chip: 'Helio G88', maAktif: 435, kam: 1.15, ket: 'Mini Capsule · 64 MP · SUPERVOOC 33W',
      varian: [[6, 128, 2499000, 'realmec55'], [8, 256, 2999000]] },
    { seriId: 'realmegt3', merek: 'realme', nama: 'realme GT3 240W', tahun: 2023, bln: 6, mah: 4600, watt: 240, port: 'typec', chip: 'Snapdragon 8+ Gen 1', maAktif: 460, kam: 1.62, ket: 'Charger terkencang 240W (penuh 9,5 menit!) · 1 TB',
      varian: [[16, 1024, 9499000, 'realmegt3']] },
    { seriId: 'realme11pp', merek: 'realme', nama: 'realme 11 Pro+ 5G', tahun: 2023, bln: 7, mah: 5000, watt: 100, port: 'typec', chip: 'Dimensity 7050', maAktif: 410, kam: 1.64, ket: '200 MP 4× Lossless Zoom · Vegan Leather · 100W',
      varian: [[12, 512, 6999000, 'realme11pro']] },
    { seriId: 'realmegt6', merek: 'realme', nama: 'realme GT 6', tahun: 2024, bln: 6, mah: 5500, watt: 120, port: 'typec', chip: 'Snapdragon 8s Gen 3', maAktif: 445, kam: 1.76, ket: 'Layar 6.000 nits · 5.500 mAh · 120W SUPERVOOC',
      varian: [[12, 256, 7999000]] },
    { seriId: 'realme14pp', merek: 'realme', nama: 'realme 14 Pro+ 5G', tahun: 2025, bln: 4, mah: 6000, watt: 80, port: 'typec', chip: 'Snapdragon 7s Gen 3', maAktif: 415, kam: 1.74, ket: 'Bodi berubah warna dingin · Periscope 3× · 6.000 mAh',
      varian: [[12, 512, 6499000, 'realme14pro']] },
    { seriId: 'realmegt8', merek: 'realme', nama: 'realme GT 8', tahun: 2026, bln: 5, mah: 7500, watt: 100, port: 'typec', chip: 'Snapdragon 8 Elite (3nm)', maAktif: 485, kam: 1.88, ket: '7.500 mAh Titan Si/C · 100W · Flagship killer',
      varian: [[12, 512, 8999000, 'realmegt8']] },

    /* ===================== HUAWEI (Resmi Indonesia 2019–2026) ===================== */
    { seriId: 'huaweip30p', merek: 'Huawei', nama: 'HUAWEI P30 Pro', tahun: 2019, bln: 4, mah: 4200, watt: 40, port: 'typec', chip: 'Kirin 980', maAktif: 425, kam: 1.68, ket: 'Leica Quad 50× SuperZoom · GMS lengkap',
      varian: [[8, 256, 12999000]] },
    { seriId: 'huaweip40p', merek: 'Huawei', nama: 'HUAWEI P40 Pro 5G', tahun: 2020, bln: 4, mah: 4200, watt: 40, port: 'typec', chip: 'Kirin 990 5G', maAktif: 430, kam: 1.82, ket: 'Ultra Vision Leica 50 MP · 5× Optical · 40W',
      varian: [[8, 256, 14499000]] },
    { seriId: 'huaweimate40p', merek: 'Huawei', nama: 'HUAWEI Mate 40 Pro', tahun: 2020, bln: 12, mah: 4400, watt: 66, port: 'typec', chip: 'Kirin 9000 (5nm)', maAktif: 445, kam: 1.88, ket: 'Space Ring Leica · 66W SuperCharge · 50W Wireless',
      varian: [[8, 256, 15999000]] },
    { seriId: 'huaweip50p', merek: 'Huawei', nama: 'HUAWEI P50 Pro', tahun: 2022, bln: 2, mah: 4360, watt: 66, port: 'typec', chip: 'Snapdragon 888 4G', maAktif: 465, kam: 1.96, ket: 'Dual-Matrix Leica · True-Chroma 120Hz · 66W',
      varian: [[8, 256, 14999000]] },
    { seriId: 'huaweimate50p', merek: 'Huawei', nama: 'HUAWEI Mate 50 Pro', tahun: 2022, bln: 12, mah: 4700, watt: 66, port: 'typec', chip: 'Snapdragon 8+ Gen 1 4G', maAktif: 450, kam: 2.04, ket: 'XMAGE Variable Aperture f/1.4–f/4.0 · Kunlun Glass',
      varian: [[8, 256, 16999000], [8, 512, 18999000]] },
    { seriId: 'huaweip60p', merek: 'Huawei', nama: 'HUAWEI P60 Pro', tahun: 2023, bln: 6, mah: 4815, watt: 88, port: 'typec', chip: 'Snapdragon 8+ Gen 1 4G', maAktif: 455, kam: 2.12, ket: 'Rococo Pearl · Ultra Lighting Telephoto XMAGE · 88W',
      varian: [[8, 256, 15999000], [12, 512, 18999000]] },
    { seriId: 'huaweipura70u', merek: 'Huawei', nama: 'HUAWEI Pura 70 Ultra', tahun: 2024, bln: 12, mah: 5200, watt: 100, port: 'typec', chip: 'Kirin 9010', maAktif: 485, kam: 2.28, ket: 'Lensa Retractable 1 Inci Pop-Out · 100W + 80W Wireless',
      varian: [[16, 512, 17999000], [16, 1024, 20999000]] },
    { seriId: 'huaweipura80u', merek: 'Huawei', nama: 'HUAWEI Pura 80 Ultra', tahun: 2025, bln: 7, mah: 5700, watt: 100, port: 'typec', chip: 'Kirin 9020', maAktif: 495, kam: 2.36, ket: 'Switchable Dual Telephoto · Sensor 1 Inci · 100W',
      varian: [[16, 512, 19999000], [16, 1024, 21999000, 'huaweipura80u']] },

    /* ===================== GOOGLE (Pixel Series 2019–2025) ===================== */
    { seriId: 'pixel4xl', merek: 'Google', nama: 'Google Pixel 4 XL', tahun: 2019, bln: 10, mah: 3700, watt: 18, port: 'typec', chip: 'Snapdragon 855', maAktif: 430, kam: 1.62, ket: 'OLED 90Hz · Astrophotography · Face Unlock',
      varian: [[6, 64, 13499000], [6, 128, 14999000]] },
    { seriId: 'pixel4a', merek: 'Google', nama: 'Google Pixel 4a', tahun: 2020, bln: 8, mah: 3140, watt: 18, port: 'typec', chip: 'Snapdragon 730G', maAktif: 380, kam: 1.50, ket: 'Compact 5,8" · Kamera Google paling konsisten',
      varian: [[6, 128, 6499000]] },
    { seriId: 'pixel5', merek: 'Google', nama: 'Google Pixel 5', tahun: 2020, bln: 10, mah: 4080, watt: 18, port: 'typec', chip: 'Snapdragon 765G', maAktif: 390, kam: 1.62, ket: 'Bezel simetris · 90Hz · Aluminium · IP68',
      varian: [[8, 128, 10999000]] },
    { seriId: 'pixel6p', merek: 'Google', nama: 'Google Pixel 6 Pro', tahun: 2021, bln: 10, mah: 5003, watt: 23, port: 'typec', chip: 'Google Tensor (5nm)', maAktif: 470, kam: 1.84, ket: 'Camera Bar ikonik · 50 MP + 4× Periscope · 120Hz',
      varian: [[12, 128, 13999000], [12, 256, 15499000]] },
    { seriId: 'pixel7p', merek: 'Google', nama: 'Google Pixel 7 Pro', tahun: 2022, bln: 10, mah: 5000, watt: 23, port: 'typec', chip: 'Google Tensor G2', maAktif: 465, kam: 1.94, ket: '5× Telephoto · Macro Focus · Photo Unblur',
      varian: [[12, 128, 13999000], [12, 256, 15499000]] },
    { seriId: 'pixel8p', merek: 'Google', nama: 'Google Pixel 8 Pro', tahun: 2023, bln: 10, mah: 5050, watt: 30, port: 'typec', chip: 'Google Tensor G3', maAktif: 460, kam: 2.04, ket: 'Super Actua OLED · Update OS 7 Tahun · Pro Controls',
      varian: [[12, 128, 15999000], [12, 256, 17499000], [12, 512, 19499000]] },
    { seriId: 'pixel9pxl', merek: 'Google', nama: 'Google Pixel 9 Pro XL', tahun: 2024, bln: 8, mah: 5060, watt: 37, port: 'typec', chip: 'Google Tensor G4', maAktif: 445, kam: 2.14, ket: 'Gemini AI · 16 GB RAM · Triple 50/48/48 MP · 37W',
      varian: [[16, 128, 17999000], [16, 256, 19499000], [16, 512, 21999000]] },
    { seriId: 'pixel9a', merek: 'Google', nama: 'Google Pixel 9a', tahun: 2025, bln: 4, mah: 5100, watt: 23, port: 'typec', chip: 'Google Tensor G4', maAktif: 430, kam: 1.86, ket: 'Baterai Pixel terbesar 5.100 mAh · Bodi rata',
      varian: [[8, 128, 7999000], [8, 256, 8999000, 'pixel9a']] },
    { seriId: 'pixel10p', merek: 'Google', nama: 'Google Pixel 10 Pro', tahun: 2025, bln: 8, mah: 5100, watt: 37, port: 'typec', chip: 'Google Tensor G5 (TSMC 3nm)', maAktif: 410, kam: 2.22, ket: 'Chip Tensor G5 3nm super irit · AI kamera tingkat studio',
      varian: [[16, 256, 18999000], [16, 512, 21499000]] },

    /* ===================== INFINIX (Resmi Indonesia 2019–2026) ===================== */
    { seriId: 'infinixhot8', merek: 'Infinix', nama: 'Infinix Hot 8', tahun: 2019, bln: 10, mah: 5000, watt: 10, port: 'microusb', chip: 'Helio A22 / P22', maAktif: 440, kam: 0.92, ket: 'HP driver ekonomis 5.000 mAh · Layar lega 6,6"',
      varian: [[2, 32, 1199000], [4, 64, 1399000]] },
    { seriId: 'infinixnote7', merek: 'Infinix', nama: 'Infinix Note 7', tahun: 2020, bln: 4, mah: 5000, watt: 18, port: 'microusb', chip: 'Helio G70', maAktif: 435, kam: 1.12, ket: 'Layar jumbo 6,95" · 48 MP Quad · 18W',
      varian: [[4, 64, 2099000], [6, 128, 2499000]] },
    { seriId: 'infinixnote10p', merek: 'Infinix', nama: 'Infinix Note 10 Pro', tahun: 2021, bln: 6, mah: 5000, watt: 33, port: 'typec', chip: 'Helio G95', maAktif: 455, kam: 1.24, ket: '90Hz 6,95" · NFC · 64 MP · 33W',
      varian: [[6, 64, 2749000], [8, 128, 2999000]] },
    { seriId: 'infinixzerou', merek: 'Infinix', nama: 'Infinix Zero Ultra 180W', tahun: 2022, bln: 10, mah: 4500, watt: 180, port: 'typec', chip: 'Dimensity 920', maAktif: 430, kam: 1.56, ket: '180W Thunder Charge (12 menit penuh!) · 200 MP OIS',
      varian: [[8, 256, 6599000]] },
    { seriId: 'infinixnote30', merek: 'Infinix', nama: 'Infinix Note 30', tahun: 2023, bln: 6, mah: 5000, watt: 45, port: 'typec', chip: 'Helio G99', maAktif: 410, kam: 1.20, ket: '120Hz · Bypass Charging · Speaker JBL · 45W',
      varian: [[8, 256, 2499000, 'infinix30']] },
    { seriId: 'infinixzero30', merek: 'Infinix', nama: 'Infinix Zero 30 5G', tahun: 2023, bln: 10, mah: 5000, watt: 68, port: 'typec', chip: 'Dimensity 8020', maAktif: 430, kam: 1.48, ket: 'Selfie 50 MP 4K60fps · Curved AMOLED 144Hz · 68W',
      varian: [[12, 256, 4299000, 'infinixzero30']] },
    { seriId: 'infinixnote40p', merek: 'Infinix', nama: 'Infinix Note 40 Pro', tahun: 2024, bln: 3, mah: 5000, watt: 70, port: 'typec', chip: 'Helio G99 Ultimate', maAktif: 405, kam: 1.44, ket: 'MagCharge Wireless 20W · 70W · 108 MP OIS',
      varian: [[8, 256, 3499000]] },
    { seriId: 'infinixgt20p', merek: 'Infinix', nama: 'Infinix GT 20 Pro 5G', tahun: 2024, bln: 5, mah: 5000, watt: 45, port: 'typec', chip: 'Dimensity 8200 Ultimate', maAktif: 445, kam: 1.48, ket: 'Chip gaming Pixelworks · AMOLED 144Hz · RGB Mecha',
      varian: [[8, 256, 4399000], [12, 256, 4699000]] },
    { seriId: 'infinixnote50x', merek: 'Infinix', nama: 'Infinix Note 50x 5G', tahun: 2025, bln: 5, mah: 5500, watt: 45, port: 'typec', chip: 'Dimensity 7300 Ultimate', maAktif: 405, kam: 1.38, ket: '5.500 mAh · Military Grade · 45W',
      varian: [[8, 256, 2599000, 'infinixnote50x']] },
    { seriId: 'infinixgt40p', merek: 'Infinix', nama: 'Infinix GT 40 Pro', tahun: 2026, bln: 5, mah: 6000, watt: 90, port: 'typec', chip: 'Dimensity 8500 Ultimate', maAktif: 475, kam: 1.62, ket: '6.000 mAh · Trigger Gaming · 90W',
      varian: [[12, 512, 4999000, 'infinixgt40p']] },

    /* ===================== TECNO (Resmi Indonesia 2020–2025) ===================== */
    { seriId: 'tecnospark5p', merek: 'TECNO', nama: 'TECNO Spark 5 Pro', tahun: 2020, bln: 7, mah: 5000, watt: 10, port: 'microusb', chip: 'Helio A25', maAktif: 440, kam: 0.96, ket: 'Debut resmi TECNO Indonesia · 5.000 mAh · 6,6"',
      varian: [[4, 64, 1599000]] },
    { seriId: 'tecnopova1', merek: 'TECNO', nama: 'TECNO POVA', tahun: 2020, bln: 11, mah: 6000, watt: 18, port: 'microusb', chip: 'Helio G80', maAktif: 445, kam: 1.06, ket: 'Baterai jumbo 6.000 mAh pertama TECNO · Layar 6,8"',
      varian: [[6, 64, 1899000]] },
    { seriId: 'tecnopova2', merek: 'TECNO', nama: 'TECNO POVA 2', tahun: 2021, bln: 7, mah: 7000, watt: 18, port: 'typec', chip: 'Helio G85', maAktif: 440, kam: 1.12, ket: 'Baterai monster 7.000 mAh favorit ojol · USB-C 18W',
      varian: [[6, 128, 2399000]] },
    { seriId: 'tecnopova4p', merek: 'TECNO', nama: 'TECNO POVA 4 Pro', tahun: 2022, bln: 10, mah: 6000, watt: 45, port: 'typec', chip: 'Helio G99', maAktif: 410, kam: 1.18, ket: 'AMOLED 90Hz · 6.000 mAh · 45W Fast Charge',
      varian: [[8, 128, 2999000], [8, 256, 3199000]] },
    { seriId: 'tecnopova5', merek: 'TECNO', nama: 'TECNO POVA 5', tahun: 2023, bln: 8, mah: 6000, watt: 45, port: 'typec', chip: 'Helio G99', maAktif: 410, kam: 1.20, ket: '6.000 mAh · 120Hz · Bypass Charging · 45W',
      varian: [[8, 256, 2299000, 'tecnopova5']] },
    { seriId: 'tecnopova6p', merek: 'TECNO', nama: 'TECNO POVA 6 Pro 5G', tahun: 2024, bln: 8, mah: 6000, watt: 70, port: 'typec', chip: 'Dimensity 6080', maAktif: 415, kam: 1.38, ket: 'AMOLED 120Hz · 108 MP · 6.000 mAh · 70W',
      varian: [[12, 256, 3299000]] },
    { seriId: 'tecnopova7', merek: 'TECNO', nama: 'TECNO POVA 7', tahun: 2025, bln: 6, mah: 7000, watt: 45, port: 'typec', chip: 'Helio G100 Ultimate', maAktif: 420, kam: 1.30, ket: '7.000 mAh jumbo tahan 2 hari narik · 45W',
      varian: [[8, 256, 2499000, 'tecnopova7']] },
    { seriId: 'tecnospark40p', merek: 'TECNO', nama: 'TECNO Spark 40 Pro+', tahun: 2025, bln: 8, mah: 5200, watt: 45, port: 'typec', chip: 'Helio G200', maAktif: 415, kam: 1.38, ket: 'Curved AMOLED 144Hz tipis · 45W + Wireless 30W',
      varian: [[8, 256, 2899000, 'tecnospark40p']] },

    /* ===================== SONY (Xperia 2019–2025) ===================== */
    { seriId: 'xperia5', merek: 'Sony', nama: 'Sony Xperia 5', tahun: 2019, bln: 10, mah: 3140, watt: 18, port: 'typec', chip: 'Snapdragon 855', maAktif: 415, kam: 1.54, ket: 'OLED 21:9 CinemaWide · Eye AF · IP68',
      varian: [[6, 128, 11499000]] },
    { seriId: 'xperia1ii', merek: 'Sony', nama: 'Sony Xperia 1 II', tahun: 2020, bln: 5, mah: 4000, watt: 21, port: 'typec', chip: 'Snapdragon 865', maAktif: 440, kam: 1.72, ket: '4K OLED 21:9 · ZEISS T* · Photo Pro Alpha',
      varian: [[8, 256, 16999000]] },
    { seriId: 'xperia1iii', merek: 'Sony', nama: 'Sony Xperia 1 III', tahun: 2021, bln: 7, mah: 4500, watt: 30, port: 'typec', chip: 'Snapdragon 888', maAktif: 475, kam: 1.84, ket: '4K OLED 120Hz pertama · Variable Telephoto ZEISS',
      varian: [[12, 256, 18999000]] },
    { seriId: 'xperia1iv', merek: 'Sony', nama: 'Sony Xperia 1 IV', tahun: 2022, bln: 6, mah: 5000, watt: 30, port: 'typec', chip: 'Snapdragon 8 Gen 1', maAktif: 485, kam: 1.94, ket: 'True Optical Zoom 85–125mm · 4K 120fps semua lensa',
      varian: [[12, 256, 19999000]] },
    { seriId: 'xperia1v', merek: 'Sony', nama: 'Sony Xperia 1 V', tahun: 2023, bln: 6, mah: 5000, watt: 30, port: 'typec', chip: 'Snapdragon 8 Gen 2', maAktif: 430, kam: 2.08, ket: 'Sensor Exmor T Dual-Layer · 4K OLED · Jack 3,5mm',
      varian: [[12, 256, 20999000]] },
    { seriId: 'xperia10vi', merek: 'Sony', nama: 'Sony Xperia 10 VI', tahun: 2024, bln: 6, mah: 5000, watt: 21, port: 'typec', chip: 'Snapdragon 6 Gen 1', maAktif: 355, kam: 1.44, ket: 'Super ringan 164g · IP68 · Baterai tahan 2 hari',
      varian: [[8, 128, 6499000, 'xperia10vi']] },
    { seriId: 'xperia1vi', merek: 'Sony', nama: 'Sony Xperia 1 VI', tahun: 2024, bln: 6, mah: 5000, watt: 30, port: 'typec', chip: 'Snapdragon 8 Gen 3', maAktif: 415, kam: 2.16, ket: 'Optical Zoom 85–170mm + Tele-Macro · LTPO super irit',
      varian: [[12, 256, 21999000], [12, 512, 23999000]] },
    { seriId: 'xperia1vii', merek: 'Sony', nama: 'Sony Xperia 1 VII', tahun: 2025, bln: 5, mah: 5000, watt: 30, port: 'typec', chip: 'Snapdragon 8 Elite (3nm)', maAktif: 410, kam: 2.24, ket: 'Walkman Audio + Exmor T + AI Alpha Focus',
      varian: [[12, 256, 22999000], [16, 512, 25499000]] },

    /* ===================== SHARP (AQUOS Resmi Indonesia 2019–2026) ===================== */
    { seriId: 'aquosr3', merek: 'Sharp', nama: 'Sharp AQUOS R3', tahun: 2019, bln: 8, mah: 3200, watt: 18, port: 'typec', chip: 'Snapdragon 855', maAktif: 420, kam: 1.46, ket: 'Pro IGZO 120Hz · Resmi Sharp Indonesia',
      varian: [[6, 128, 12999000]] },
    { seriId: 'aquoszero2', merek: 'Sharp', nama: 'Sharp AQUOS zero2', tahun: 2020, bln: 6, mah: 3130, watt: 18, port: 'typec', chip: 'Snapdragon 855', maAktif: 415, kam: 1.44, ket: 'OLED 240Hz super ringan 141g · Resmi Sharp Indo',
      varian: [[8, 256, 12999000]] },
    { seriId: 'aquossense4p', merek: 'Sharp', nama: 'Sharp AQUOS sense4 plus', tahun: 2021, bln: 1, mah: 4120, watt: 18, port: 'typec', chip: 'Snapdragon 720G', maAktif: 395, kam: 1.24, ket: '90Hz 6,7" · IP68 tahan air · Resmi Sharp Indo',
      varian: [[8, 128, 4499000]] },
    { seriId: 'aquosv6p', merek: 'Sharp', nama: 'Sharp AQUOS V6 Plus', tahun: 2022, bln: 2, mah: 5000, watt: 15, port: 'typec', chip: 'Helio G25', maAktif: 430, kam: 1.04, ket: 'NFC · 5.000 mAh · Garansi Resmi Sharp Indonesia',
      varian: [[4, 64, 2499000]] },
    { seriId: 'aquosr7s', merek: 'Sharp', nama: 'Sharp AQUOS R7s', tahun: 2023, bln: 7, mah: 5000, watt: 27, port: 'typec', chip: 'Snapdragon 8 Gen 1', maAktif: 475, kam: 1.98, ket: 'Sensor kamera 1 inci 47,2 MP · Pro IGZO 240Hz',
      varian: [[12, 256, 15999000]] },
    { seriId: 'aquosr8sp', merek: 'Sharp', nama: 'Sharp AQUOS R8s pro', tahun: 2023, bln: 12, mah: 5000, watt: 27, port: 'typec', chip: 'Snapdragon 8 Gen 2', maAktif: 465, kam: 2.04, ket: 'Sensor 1 inci + Filter Lensa Magnetik · IGZO 240Hz',
      varian: [[12, 256, 15999000, 'aquosr8spro']] },
    { seriId: 'aquossense8', merek: 'Sharp', nama: 'Sharp AQUOS sense8', tahun: 2024, bln: 1, mah: 5000, watt: 18, port: 'typec', chip: 'Snapdragon 6 Gen 1', maAktif: 355, kam: 1.50, ket: 'IGZO OLED 159g · MIL-STD-810G · Irit 2 hari',
      varian: [[8, 256, 5999000, 'aquossense8']] },
    { seriId: 'aquossense9', merek: 'Sharp', nama: 'Sharp AQUOS sense9', tahun: 2025, bln: 2, mah: 5000, watt: 36, port: 'typec', chip: 'Snapdragon 7s Gen 2', maAktif: 385, kam: 1.60, ket: 'Desain Miyake · Pro IGZO 240Hz · IP68 · 36W',
      varian: [[8, 256, 6199000, 'aquossense9']] },
    { seriId: 'aquosr9p', merek: 'Sharp', nama: 'Sharp AQUOS R9 pro Leica', tahun: 2025, bln: 2, mah: 5000, watt: 32, port: 'typec', chip: 'Snapdragon 8s Gen 3', maAktif: 460, kam: 2.18, ket: 'Triple 50,3 MP Leica Vario-Summicron + Tombol Shutter',
      varian: [[12, 512, 17999000, 'aquosr9pro']] },
    { seriId: 'aquosr10', merek: 'Sharp', nama: 'Sharp AQUOS R10', tahun: 2026, bln: 1, mah: 5300, watt: 45, port: 'typec', chip: 'Snapdragon 8 Elite (3nm)', maAktif: 455, kam: 2.22, ket: 'Pro IGZO OLED 3.000 nits · Kamera Leica generasi baru',
      varian: [[12, 512, 16499000, 'aquosr10']] },

    /* ===================== ASUS (ROG Phone & Zenfone Resmi Indonesia 2019–2025) ===================== */
    { seriId: 'rogphone2', merek: 'ASUS', nama: 'ASUS ROG Phone II', tahun: 2019, bln: 12, mah: 6000, watt: 30, port: 'typec', chip: 'Snapdragon 855+', maAktif: 520, kam: 1.44, ket: 'AMOLED 120Hz · 6.000 mAh · AirTrigger II',
      varian: [[8, 128, 8499000], [12, 512, 12499000]] },
    { seriId: 'rogphone3', merek: 'ASUS', nama: 'ASUS ROG Phone 3', tahun: 2020, bln: 9, mah: 6000, watt: 30, port: 'typec', chip: 'Snapdragon 865+', maAktif: 530, kam: 1.54, ket: 'AMOLED 144Hz · 6.000 mAh · Monster Gaming 2020',
      varian: [[8, 128, 9999000], [12, 256, 14999000]] },
    { seriId: 'rogphone5', merek: 'ASUS', nama: 'ASUS ROG Phone 5', tahun: 2021, bln: 6, mah: 6000, watt: 65, port: 'typec', chip: 'Snapdragon 888', maAktif: 550, kam: 1.60, ket: '6.000 mAh · 65W · Dual Front Speaker terbaik',
      varian: [[8, 128, 9999000], [12, 256, 14999000]] },
    { seriId: 'zenfone8', merek: 'ASUS', nama: 'ASUS Zenfone 8', tahun: 2021, bln: 10, mah: 4000, watt: 30, port: 'typec', chip: 'Snapdragon 888', maAktif: 455, kam: 1.62, ket: 'Compact Flagship 5,9" 120Hz · IP68 · Jack 3,5mm',
      varian: [[8, 128, 7999000], [16, 256, 11999000]] },
    { seriId: 'rogphone6', merek: 'ASUS', nama: 'ASUS ROG Phone 6', tahun: 2022, bln: 9, mah: 6000, watt: 65, port: 'typec', chip: 'Snapdragon 8+ Gen 1', maAktif: 530, kam: 1.66, ket: '165Hz AMOLED · 6.000 mAh · IPX4 · 65W',
      varian: [[8, 256, 10999000], [12, 256, 13999000]] },
    { seriId: 'zenfone9', merek: 'ASUS', nama: 'ASUS Zenfone 9', tahun: 2022, bln: 11, mah: 4300, watt: 30, port: 'typec', chip: 'Snapdragon 8+ Gen 1', maAktif: 410, kam: 1.72, ket: 'Compact 5,9" · 6-Axis Gimbal OIS · Baterai irit',
      varian: [[6, 128, 7999000], [8, 256, 9999000], [16, 256, 11999000]] },
    { seriId: 'rogphone7', merek: 'ASUS', nama: 'ASUS ROG Phone 7', tahun: 2023, bln: 7, mah: 6000, watt: 65, port: 'typec', chip: 'Snapdragon 8 Gen 2', maAktif: 525, kam: 1.72, ket: '165Hz · 6.000 mAh · AeroActive Portal',
      varian: [[8, 256, 10999000], [12, 256, 13999000]] },
    { seriId: 'zenfone10', merek: 'ASUS', nama: 'ASUS Zenfone 10', tahun: 2023, bln: 9, mah: 4300, watt: 30, port: 'typec', chip: 'Snapdragon 8 Gen 2', maAktif: 400, kam: 1.78, ket: 'Compact 5,9" 144Hz · Wireless Charging · Gimbal 2.0',
      varian: [[8, 128, 8999000], [16, 512, 11999000]] },
    { seriId: 'rogphone8', merek: 'ASUS', nama: 'ASUS ROG Phone 8', tahun: 2024, bln: 3, mah: 5500, watt: 65, port: 'typec', chip: 'Snapdragon 8 Gen 3', maAktif: 515, kam: 1.88, ket: 'IP68 · Telephoto 3× · Wireless 15W · 65W',
      varian: [[12, 256, 10999000], [16, 512, 14999000]] },
    { seriId: 'rogphone9', merek: 'ASUS', nama: 'ASUS ROG Phone 9 Pro', tahun: 2025, bln: 3, mah: 5800, watt: 65, port: 'typec', chip: 'Snapdragon 8 Elite (3nm)', maAktif: 520, kam: 1.94, ket: 'AniMe Vision 648 LED · 185Hz · 5.800 mAh · IP68',
      varian: [[16, 512, 16999000], [24, 1024, 21999000]] }
  ];

  /* ---------- P228: KELENGKAPAN HP 2019 + 2020 (semua unit resmi Indonesia; unit 2019 tetap dijual di 2020, unit 2020 menunggu bulan rilis) ---------- */
  function H(id, merek, nama, th, bln, mah, w, port, chip, ma, kam, ket, varian) {
    SERI_HP.push({ seriId: id, merek: merek, nama: nama, tahun: th, bln: bln, mah: mah, watt: w, port: port, chip: chip, maAktif: ma, kam: kam, ket: ket, varian: varian });
  }
  /* ===== Samsung ===== */
  H('galaxym10', 'Samsung', 'Galaxy M10', 2019, 3, 3400, 10, 'microusb', 'Exynos 7870', 450, 0.90, 'Entry Samsung · Layar Infinity-V 6,2"', [[2, 16, 1699000]]);
  H('galaxya10', 'Samsung', 'Galaxy A10', 2019, 3, 3400, 10, 'microusb', 'Exynos 7884', 450, 0.92, 'Entry Samsung · Infinity-V 6,2" · Kamera 13 MP', [[2, 32, 1699000]]);
  H('galaxya20', 'Samsung', 'Galaxy A20', 2019, 4, 4000, 15, 'microusb', 'Exynos 7884', 440, 1.00, 'Super AMOLED 6,4" · Dual kamera · Fast charging 15W', [[3, 32, 2699000]]);
  H('galaxya20s', 'Samsung', 'Galaxy A20s', 2019, 10, 4000, 15, 'microusb', 'Snapdragon 450', 435, 1.04, 'IPS 6,5" · Triple kamera 13 MP · 15W', [[3, 32, 2299000], [4, 64, 2599000]]);
  H('galaxya30', 'Samsung', 'Galaxy A30', 2019, 3, 4000, 15, 'typec', 'Exynos 7904', 430, 1.10, 'Super AMOLED 6,4" · Dual 16 MP · USB-C', [[4, 64, 3199000]]);
  H('galaxya30s', 'Samsung', 'Galaxy A30s', 2019, 9, 4000, 15, 'typec', 'Exynos 7904', 430, 1.14, 'Super AMOLED 6,4" · Triple 25 MP · USB-C', [[4, 64, 3099000]]);
  H('galaxya50', 'Samsung', 'Galaxy A50', 2019, 3, 4000, 15, 'typec', 'Exynos 9610', 420, 1.16, 'Super AMOLED 6,4" · Triple 25 MP · Fingerprint layar', [[4, 64, 3499000]]);
  H('galaxya70', 'Samsung', 'Galaxy A70', 2019, 4, 4500, 25, 'typec', 'Snapdragon 675', 415, 1.22, 'Super AMOLED 6,7" · Triple 32 MP · Super Fast 25W', [[6, 128, 5799000], [8, 128, 5899000]]);
  H('galaxya70s', 'Samsung', 'Galaxy A70s', 2019, 11, 4500, 25, 'typec', 'Snapdragon 675', 415, 1.30, 'Super AMOLED 6,7" · Kamera 64 MP · 25W', [[8, 128, 5999000]]);
  H('galaxya80', 'Samsung', 'Galaxy A80', 2019, 5, 3700, 25, 'typec', 'Snapdragon 730', 410, 1.36, 'Kamera putar Rotating · Super AMOLED 6,7" · 25W', [[8, 128, 8499000]]);
  H('galaxym20', 'Samsung', 'Galaxy M20', 2019, 3, 5000, 15, 'typec', 'Exynos 7904', 430, 1.02, 'Baterai 5.000 mAh · Infinity-V 6,3" · Dual kamera', [[3, 32, 2799000]]);
  H('galaxym30s', 'Samsung', 'Galaxy M30s', 2019, 10, 6000, 15, 'typec', 'Exynos 9611', 440, 1.14, 'Baterai 6.000 mAh · Super AMOLED 6,4" · Triple 48 MP', [[4, 64, 3299000]]);
  H('galaxys10e', 'Samsung', 'Galaxy S10e', 2019, 3, 3100, 15, 'typec', 'Exynos 9820 (8nm)', 380, 1.48, 'Dynamic AMOLED 5,8" · Dual 12 MP · IP68', [[6, 128, 10499000]]);
  H('galaxys10', 'Samsung', 'Galaxy S10', 2019, 3, 3400, 15, 'typec', 'Exynos 9820 (8nm)', 380, 1.58, 'Dynamic AMOLED 6,1" · Triple 12 MP · Fingerprint ultrasonik', [[8, 128, 12999000]]);
  H('galaxys10p', 'Samsung', 'Galaxy S10+', 2019, 3, 4100, 15, 'typec', 'Exynos 9820 (8nm)', 390, 1.62, 'Dynamic AMOLED 6,4" · Triple 12 MP · Wireless PowerShare', [[8, 128, 14999000], [8, 512, 18999000]]);
  H('galaxynote10', 'Samsung', 'Galaxy Note10', 2019, 8, 3500, 25, 'typec', 'Exynos 9825 (7nm)', 385, 1.56, 'Dynamic AMOLED 6,3" · S Pen · Triple 12 MP', [[8, 256, 14999000]]);
  H('galaxys10lite', 'Samsung', 'Galaxy S10 Lite', 2020, 2, 4500, 25, 'typec', 'Snapdragon 855', 395, 1.50, 'Super AMOLED Plus 6,7" · Triple 48 MP OIS · 25W', [[8, 128, 8999000]]);
  H('galaxynote10lite', 'Samsung', 'Galaxy Note10 Lite', 2020, 2, 4500, 25, 'typec', 'Exynos 9810', 395, 1.46, 'Super AMOLED Plus 6,7" · S Pen · Triple 12 MP', [[6, 128, 8199000]]);
  H('galaxyzflip', 'Samsung', 'Galaxy Z Flip', 2020, 2, 3300, 15, 'typec', 'Snapdragon 855+', 380, 1.40, 'Layar lipat 6,7" · Hideaway Hinge · Dual 12 MP', [[8, 256, 21888000]]);
  H('galaxya11', 'Samsung', 'Galaxy A11', 2020, 6, 4000, 15, 'typec', 'Snapdragon 450', 440, 1.00, 'Infinity-O 6,4" · Triple kamera 13 MP · 15W', [[3, 32, 1999000]]);
  H('galaxya21s', 'Samsung', 'Galaxy A21s', 2020, 6, 5000, 15, 'typec', 'Exynos 850', 435, 1.12, 'Baterai 5.000 mAh · Quad 48 MP · Infinity-O 6,5"', [[4, 64, 2499000], [6, 128, 2999000]]);
  H('galaxya31', 'Samsung', 'Galaxy A31', 2020, 5, 5000, 15, 'typec', 'Helio P65', 430, 1.20, 'Super AMOLED 6,4" · Quad 48 MP · 5.000 mAh', [[6, 128, 3999000]]);
  H('galaxym21', 'Samsung', 'Galaxy M21', 2020, 3, 6000, 15, 'typec', 'Exynos 9611', 440, 1.18, 'Baterai 6.000 mAh · Super AMOLED 6,4" · Triple 48 MP', [[4, 64, 2999000]]);
  H('galaxym31', 'Samsung', 'Galaxy M31', 2020, 6, 6000, 15, 'typec', 'Exynos 9611', 440, 1.24, 'Baterai 6.000 mAh · Super AMOLED 6,4" · Quad 64 MP', [[6, 128, 3999000]]);
  H('galaxynote20', 'Samsung', 'Galaxy Note20', 2020, 8, 4300, 25, 'typec', 'Exynos 990', 405, 1.52, 'Super AMOLED Plus 6,7" · S Pen · Triple 12 MP', [[8, 256, 14999000]]);
  H('galaxyzfold2', 'Samsung', 'Galaxy Z Fold2 5G', 2020, 9, 4500, 25, 'typec', 'Snapdragon 865+', 400, 1.52, 'Layar lipat 7,6" · Cover 6,2" · Triple 12 MP', [[12, 256, 31999000]]);
  /* ===== Xiaomi / Redmi / POCO ===== */
  H('redmi7a', 'Xiaomi', 'Redmi 7A', 2019, 7, 4000, 10, 'microusb', 'Snapdragon 439', 450, 0.88, 'Entry Xiaomi · 5,45" · Kamera 12 MP', [[2, 16, 1199000], [2, 32, 1349000]]);
  H('redmi7', 'Xiaomi', 'Redmi 7', 2019, 4, 4000, 10, 'microusb', 'Snapdragon 632', 440, 0.96, 'HD+ 6,26" · Dual 12 MP · Gorilla Glass 5', [[3, 32, 1799000]]);
  H('redmi8a', 'Xiaomi', 'Redmi 8A', 2019, 10, 5000, 18, 'typec', 'Snapdragon 439', 440, 0.92, 'Baterai 5.000 mAh · USB-C · Fast charging 18W', [[2, 32, 1299000]]);
  H('redmi8apro', 'Xiaomi', 'Redmi 8A Pro', 2020, 3, 5000, 18, 'typec', 'Snapdragon 439', 440, 0.94, 'Baterai 5.000 mAh · USB-C · 18W', [[3, 32, 1499000]]);
  H('redminote7', 'Xiaomi', 'Redmi Note 7', 2019, 3, 4000, 18, 'typec', 'Snapdragon 660', 425, 1.12, 'Kamera 48 MP · Gorilla Glass 5 · QC4 18W', [[3, 32, 1899000], [4, 64, 2199000]]);
  H('mi9', 'Xiaomi', 'Xiaomi Mi 9', 2019, 5, 3300, 27, 'typec', 'Snapdragon 855', 385, 1.52, 'AMOLED 6,39" · Triple 48 MP · Wireless 20W', [[6, 64, 6199000]]);
  H('mia3', 'Xiaomi', 'Xiaomi Mi A3', 2019, 8, 4030, 18, 'typec', 'Snapdragon 665', 425, 1.20, 'Android One · AMOLED 6,01" · Triple 48 MP', [[4, 64, 2999000]]);
  H('minote10', 'Xiaomi', 'Xiaomi Mi Note 10', 2020, 2, 5260, 30, 'typec', 'Snapdragon 730G', 410, 1.70, 'Kamera 108 MP Penta · AMOLED 6,47" · 30W', [[6, 128, 6199000]]);
  H('minote10pro', 'Xiaomi', 'Xiaomi Mi Note 10 Pro', 2020, 1, 5260, 30, 'typec', 'Snapdragon 730G', 410, 1.78, 'Kamera 108 MP Penta 8P · AMOLED 6,47" · 30W', [[8, 256, 6999000]]);
  H('redmi9', 'Xiaomi', 'Redmi 9', 2020, 6, 5020, 18, 'typec', 'Helio G80', 435, 1.04, 'Baterai 5.020 mAh · Quad 13 MP · 18W', [[3, 32, 1599000], [4, 64, 1799000]]);
  H('redmi9a', 'Xiaomi', 'Redmi 9A', 2020, 7, 5000, 10, 'microusb', 'Helio G25', 450, 0.90, 'Baterai 5.000 mAh · HD+ 6,53" · Entry', [[2, 32, 1199000]]);
  H('redmi9c', 'Xiaomi', 'Redmi 9C', 2020, 9, 5000, 10, 'microusb', 'Helio G35', 445, 0.96, 'Baterai 5.000 mAh · HD+ 6,53" · Triple kamera', [[2, 32, 1399000], [3, 64, 1599000], [4, 128, 1799000]]);
  H('redminote9', 'Xiaomi', 'Redmi Note 9', 2020, 7, 5020, 18, 'typec', 'Helio G85', 430, 1.14, 'Baterai 5.020 mAh · Quad 48 MP · 18W', [[3, 64, 2299000], [4, 128, 2699000]]);
  /* ===== OPPO ===== */
  H('oppoa1k', 'OPPO', 'OPPO A1K', 2019, 4, 4000, 10, 'microusb', 'Helio P22', 450, 0.88, 'Entry OPPO · HD+ 6,1" · Kamera 8 MP', [[2, 32, 1399000]]);
  H('oppoa5s', 'OPPO', 'OPPO A5s', 2019, 1, 4230, 10, 'microusb', 'Helio P35', 445, 0.96, 'Layar 6,2" · Dual 13 MP · Baterai 4.230 mAh', [[2, 32, 1499000], [3, 32, 1799000]]);
  H('oppoa9_2020', 'OPPO', 'OPPO A9 2020', 2019, 9, 5000, 18, 'typec', 'Snapdragon 665', 425, 1.18, 'Quad 48 MP · 5.000 mAh · VOOC 18W', [[8, 128, 3599000]]);
  H('oppoa31', 'OPPO', 'OPPO A31', 2020, 2, 4230, 10, 'microusb', 'Helio P35', 440, 1.02, 'Triple kamera 12 MP · 4.230 mAh', [[4, 64, 2499000], [4, 128, 2799000], [6, 128, 3299000]]);
  H('oppoa12', 'OPPO', 'OPPO A12', 2020, 3, 4230, 10, 'microusb', 'Helio P35', 445, 0.98, 'Dual 13 MP · Layar 6,22" · 4.230 mAh', [[3, 32, 1899000]]);
  H('oppoa52', 'OPPO', 'OPPO A52', 2020, 5, 5000, 18, 'typec', 'Snapdragon 665', 425, 1.20, 'Quad 12 MP · 5.000 mAh · Layar 90Hz', [[4, 128, 2999000]]);
  H('oppoa91', 'OPPO', 'OPPO A91', 2020, 2, 4025, 20, 'typec', 'Helio P70', 420, 1.20, 'Quad 48 MP · VOOC 3.0 20W · Fingerprint layar', [[8, 128, 3699000]]);
  H('oppoa92', 'OPPO', 'OPPO A92', 2020, 5, 5000, 18, 'typec', 'Snapdragon 665', 425, 1.24, 'Quad 48 MP · 5.000 mAh · Layar punch-hole', [[8, 128, 4099000]]);
  H('oppof11', 'OPPO', 'OPPO F11', 2019, 3, 4020, 20, 'microusb', 'Helio P70', 425, 1.18, 'Dual 48 MP · VOOC 3.0 20W · Layar penuh', [[4, 128, 3599000]]);
  H('oppof11pro', 'OPPO', 'OPPO F11 Pro', 2019, 3, 4000, 20, 'microusb', 'Helio P70', 425, 1.26, 'Kamera pop-up 16 MP · Dual 48 MP · 20W', [[6, 64, 2899000]]);
  H('oppof15', 'OPPO', 'OPPO F15', 2020, 1, 4000, 20, 'typec', 'Helio P70', 420, 1.20, 'Quad 48 MP · VOOC 3.0 20W · Desain tipis', [[8, 128, 3799000]]);
  H('opporeno', 'OPPO', 'OPPO Reno', 2019, 4, 3765, 20, 'typec', 'Snapdragon 710', 415, 1.38, 'Kamera sirip hiu · Dual 48 MP · VOOC 3.0', [[6, 256, 4999000]]);
  H('opporeno10x', 'OPPO', 'OPPO Reno 10x Zoom', 2019, 4, 4065, 20, 'typec', 'Snapdragon 855', 405, 1.52, 'Zoom hibrida 10x · Kamera sirip hiu · VOOC 3.0', [[8, 256, 8399000]]);
  H('opporeno2', 'OPPO', 'OPPO Reno2', 2019, 8, 4000, 20, 'typec', 'Snapdragon 730G', 405, 1.50, 'Quad 48 MP · Kamera sirip hiu · VOOC 3.0', [[8, 256, 7999000]]);
  H('opporeno2f', 'OPPO', 'OPPO Reno2 F', 2019, 9, 4000, 20, 'typec', 'Helio P70', 415, 1.38, 'Quad 48 MP · Kamera sirip hiu · VOOC 3.0', [[8, 128, 4899000]]);
  H('opporeno3pro', 'OPPO', 'OPPO Reno3 Pro', 2020, 4, 4025, 30, 'typec', 'Helio P95', 405, 1.58, 'Dual selfie 44 MP · Quad 64 MP · VOOC 4.0 30W', [[8, 256, 8999000]]);
  H('opporeno4f', 'OPPO', 'OPPO Reno4 F', 2020, 9, 4015, 30, 'typec', 'Helio P95', 410, 1.46, 'Quad 48 MP · VOOC 4.0 30W · AMOLED 6,43"', [[8, 128, 4999000]]);
  H('oppofindx2', 'OPPO', 'OPPO Find X2', 2020, 3, 4200, 65, 'typec', 'Snapdragon 865', 385, 1.66, 'AMOLED 120Hz QHD+ · Triple 48 MP · SuperVOOC 65W', [[12, 256, 14999000]]);
  /* ===== vivo ===== */
  H('vivoy91c', 'vivo', 'vivo Y91C', 2019, 1, 4030, 10, 'microusb', 'Helio P22', 450, 0.92, 'Layar 6,22" Halo FullView · Dual kamera', [[2, 32, 1499000]]);
  H('vivoy91', 'vivo', 'vivo Y91', 2019, 1, 4030, 10, 'microusb', 'Helio P22', 450, 0.94, 'Layar 6,22" Halo FullView · Dual kamera', [[2, 32, 1799000]]);
  H('vivoy93', 'vivo', 'vivo Y93 (2019)', 2019, 2, 4030, 10, 'microusb', 'Helio P22', 445, 0.96, 'Layar 6,22" · Dual 13 MP · Baterai 4.030 mAh', [[3, 32, 1999000]]);
  H('vivoy15', 'vivo', 'vivo Y15', 2019, 6, 5000, 10, 'microusb', 'Helio P22', 445, 1.00, 'Baterai 5.000 mAh · Triple 13 MP · Layar 6,35"', [[4, 64, 2299000]]);
  H('vivoy17', 'vivo', 'vivo Y17', 2019, 7, 5000, 18, 'typec', 'Helio P35', 440, 1.04, 'Baterai 5.000 mAh · Triple 13 MP · 18W', [[4, 64, 2599000]]);
  H('vivoy11', 'vivo', 'vivo Y11', 2019, 10, 5000, 10, 'microusb', 'Snapdragon 439', 450, 0.92, 'Baterai 5.000 mAh · Layar 6,35" · Dual 13 MP', [[2, 32, 1799000]]);
  H('vivoy19', 'vivo', 'vivo Y19', 2019, 11, 5000, 18, 'typec', 'Helio P65', 435, 1.12, 'Baterai 5.000 mAh · Triple 16 MP · 18W', [[6, 128, 2999000]]);
  H('vivos1', 'vivo', 'vivo S1', 2019, 8, 4500, 18, 'typec', 'Helio P65', 430, 1.22, 'Triple 16 MP · AMOLED 6,38" · Fingerprint layar', [[4, 128, 2999000]]);
  H('vivos1pro', 'vivo', 'vivo S1 Pro', 2019, 11, 4500, 18, 'typec', 'Snapdragon 665', 425, 1.34, 'Quad 48 MP · AMOLED 6,38" · Fingerprint layar', [[8, 128, 3699000]]);
  H('vivoz1pro', 'vivo', 'vivo Z1 Pro', 2019, 7, 5000, 18, 'typec', 'Snapdragon 712', 425, 1.18, 'Baterai 5.000 mAh · Triple 16 MP · Layar punch-hole', [[4, 64, 3699000]]);
  H('vivov15', 'vivo', 'vivo V15', 2019, 3, 4000, 18, 'typec', 'Helio P70', 425, 1.26, 'Kamera pop-up 32 MP · Triple 12 MP · 18W', [[6, 64, 3499000]]);
  H('vivov15pro', 'vivo', 'vivo V15 Pro', 2019, 2, 3700, 18, 'typec', 'Snapdragon 675', 420, 1.34, 'Kamera pop-up 32 MP · Triple 48 MP · AMOLED', [[8, 128, 4999000]]);
  H('vivov17pro', 'vivo', 'vivo V17 Pro', 2019, 9, 4100, 22, 'typec', 'Snapdragon 675', 415, 1.44, 'Dual pop-up selfie · Quad 48 MP · 22,5W', [[8, 128, 4999000]]);
  H('vivoy50', 'vivo', 'vivo Y50', 2020, 5, 5000, 18, 'typec', 'Snapdragon 665', 430, 1.20, 'Baterai 5.000 mAh · Quad 48 MP · 18W', [[8, 128, 3599000]]);
  H('vivoy30', 'vivo', 'vivo Y30', 2020, 6, 5000, 18, 'typec', 'Helio P35', 440, 1.06, 'Baterai 5.000 mAh · Quad 13 MP · 18W', [[4, 128, 2599000]]);
  H('vivoy20', 'vivo', 'vivo Y20', 2020, 8, 5000, 10, 'microusb', 'Snapdragon 460', 440, 1.04, 'Baterai 5.000 mAh · Triple 13 MP · Layar 6,51"', [[4, 64, 2099000]]);
  H('vivoy1s', 'vivo', 'vivo Y1s', 2020, 6, 4030, 10, 'microusb', 'Helio P35', 450, 0.90, 'Entry vivo · Layar 6,22" · Kamera 13 MP', [[2, 32, 1499000]]);
  H('vivov20se', 'vivo', 'vivo V20 SE', 2020, 10, 4100, 33, 'typec', 'Snapdragon 665', 420, 1.40, 'AMOLED 6,44" · Triple 48 MP · FlashCharge 33W', [[8, 128, 3999000]]);
  /* ===== realme ===== */
  H('realme3', 'realme', 'realme 3', 2019, 3, 4230, 10, 'microusb', 'Helio P70', 440, 1.04, 'Dual 13 MP · Layar 6,22" · 4.230 mAh', [[3, 32, 1999000], [4, 64, 2299000]]);
  H('realme3pro', 'realme', 'realme 3 Pro', 2019, 5, 4045, 20, 'typec', 'Snapdragon 710', 420, 1.18, 'Dual 16 MP · VOOC 3.0 20W · Layar 6,3"', [[4, 64, 2999000], [6, 128, 3499000]]);
  H('realmec2', 'realme', 'realme C2', 2019, 5, 4000, 10, 'microusb', 'Helio P22', 450, 0.90, 'Entry realme · Dual 13 MP · 4.000 mAh', [[2, 32, 1399000], [3, 32, 1599000]]);
  H('realme5', 'realme', 'realme 5', 2019, 11, 5000, 10, 'microusb', 'Snapdragon 665', 430, 1.10, 'Baterai 5.000 mAh · Quad 12 MP · Layar 6,5"', [[3, 64, 1999000]]);
  H('realme5s', 'realme', 'realme 5s', 2019, 12, 5000, 10, 'microusb', 'Snapdragon 665', 430, 1.18, 'Baterai 5.000 mAh · Quad 48 MP', [[4, 128, 2699000]]);
  H('realme5pro', 'realme', 'realme 5 Pro', 2019, 9, 4035, 20, 'typec', 'Snapdragon 712', 420, 1.28, 'Quad 48 MP · VOOC 3.0 20W', [[4, 128, 2799000], [8, 128, 3499000]]);
  H('realmext', 'realme', 'realme XT', 2019, 10, 4000, 20, 'typec', 'Snapdragon 712', 415, 1.46, 'Super AMOLED 6,4" · Quad 64 MP · VOOC 3.0 20W', [[4, 128, 3499000], [8, 128, 4199000]]);
  H('realmex2pro', 'realme', 'realme X2 Pro', 2019, 12, 4000, 50, 'typec', 'Snapdragon 855+', 390, 1.60, 'Super AMOLED 90Hz · Quad 64 MP · SuperVOOC 50W', [[12, 256, 7699000]]);
  H('realmec3', 'realme', 'realme C3', 2020, 2, 5000, 10, 'microusb', 'Helio G70', 440, 1.02, 'Baterai 5.000 mAh · Triple 12 MP · Realme UI', [[3, 32, 1599000], [3, 64, 1799000]]);
  H('realme6', 'realme', 'realme 6', 2020, 3, 4300, 30, 'typec', 'Helio G90T', 420, 1.30, 'Layar 90Hz · Quad 64 MP · VOOC 4.0 30W', [[4, 128, 3099000], [8, 128, 3799000]]);
  H('realmec11', 'realme', 'realme C11', 2020, 6, 5000, 10, 'microusb', 'Helio G35', 445, 0.96, 'Baterai 5.000 mAh · Layar 6,5" · Entry', [[2, 32, 1399000]]);
  H('realmex3sz', 'realme', 'realme X3 SuperZoom', 2020, 6, 4200, 30, 'typec', 'Snapdragon 855+', 410, 1.70, 'Layar 120Hz · Zoom 60x · Dual selfie 32 MP', [[12, 256, 6999000]]);
  H('realmec12', 'realme', 'realme C12', 2020, 9, 6000, 10, 'microusb', 'Helio G35', 445, 0.98, 'Baterai 6.000 mAh · Triple 13 MP', [[3, 32, 1899000]]);
  H('realmec15', 'realme', 'realme C15', 2020, 9, 6000, 18, 'microusb', 'Helio G35', 445, 1.04, 'Baterai 6.000 mAh · Quad 13 MP · 18W', [[3, 64, 1999000], [4, 64, 2199000], [4, 128, 2499000]]);
  H('realme7pro', 'realme', 'realme 7 Pro', 2020, 9, 4500, 65, 'typec', 'Snapdragon 720G', 420, 1.46, 'Super AMOLED · Quad 64 MP · SuperDart 65W', [[8, 128, 4999000]]);
  H('realmenarzo20', 'realme', 'realme Narzo 20', 2020, 11, 6000, 18, 'microusb', 'Helio G85', 445, 1.12, 'Baterai 6.000 mAh · Triple 48 MP · 18W', [[4, 64, 2199000], [4, 128, 2399000]]);
  H('realmenarzo20p', 'realme', 'realme Narzo 20 Pro', 2020, 11, 4500, 65, 'typec', 'Helio G95', 430, 1.36, 'Layar 90Hz · Quad 48 MP · SuperDart 65W', [[8, 128, 3399000]]);
  /* ===== Huawei ===== */
  H('huaweip30lite', 'Huawei', 'HUAWEI P30 Lite', 2019, 3, 3340, 18, 'typec', 'Kirin 710', 430, 1.24, 'Triple 48 MP · Layar 6,15" · GMS lengkap', [[4, 128, 4499000]]);
  H('huaweiy9prime', 'Huawei', 'HUAWEI Y9 Prime 2019', 2019, 8, 4000, 10, 'microusb', 'Kirin 710F', 440, 1.16, 'Kamera pop-up 16 MP · Triple 16 MP · GMS lengkap', [[4, 128, 3499000]]);
  H('huaweinova5t', 'Huawei', 'HUAWEI nova 5T', 2019, 9, 3750, 22, 'typec', 'Kirin 980', 405, 1.46, 'Quad 48 MP · Layar punch-hole 6,26" · SuperCharge 22,5W', [[8, 128, 4999000]]);
  H('huaweimate30p', 'Huawei', 'HUAWEI Mate 30 Pro', 2019, 11, 4500, 40, 'typec', 'Kirin 990', 395, 1.62, 'OLED melengkung 6,53" · Quad 40 MP · Tanpa GMS', [[8, 256, 12499000]]);
  H('huaweiy9s', 'Huawei', 'HUAWEI Y9s', 2020, 1, 4000, 10, 'typec', 'Kirin 710F', 440, 1.14, 'Kamera pop-up 16 MP · Triple 48 MP · Tanpa GMS', [[6, 128, 3699000]]);
  H('huaweinova7i', 'Huawei', 'HUAWEI nova 7i', 2020, 3, 4200, 40, 'typec', 'Kirin 810', 410, 1.34, 'Quad 48 MP · SuperCharge 40W · Tanpa GMS', [[8, 128, 4999000]]);
  H('huaweip40', 'Huawei', 'HUAWEI P40', 2020, 7, 3800, 22, 'typec', 'Kirin 990 5G', 395, 1.62, 'OLED 6,1" · Triple Leica 50 MP · Tanpa GMS', [[8, 128, 9999000]]);
  H('huaweinova7', 'Huawei', 'HUAWEI nova 7', 2020, 7, 4000, 40, 'typec', 'Kirin 985 5G', 410, 1.48, 'Quad 64 MP · SuperCharge 40W · Tanpa GMS', [[8, 128, 6899000]]);
  H('huaweip40pp', 'Huawei', 'HUAWEI P40 Pro+', 2020, 7, 4200, 40, 'typec', 'Kirin 990 5G', 400, 1.80, 'Layar 90Hz · Penta Leica 50 MP · Wireless 40W', [[8, 512, 18499000]]);
  H('huaweimatexs', 'Huawei', 'HUAWEI Mate Xs', 2020, 6, 4500, 55, 'typec', 'Kirin 990 5G', 400, 1.70, 'Layar lipat 8" · Leica Quad 40 MP · SuperCharge 55W', [[8, 512, 42999000]]);
  /* ===== Google (impor, tidak resmi) ===== */
  H('pixel3a', 'Google', 'Google Pixel 3a', 2019, 5, 3000, 18, 'typec', 'Snapdragon 670', 395, 1.62, 'OLED 5,6" · Kamera 12,2 MP Night Sight · Jack 3,5mm', [[4, 64, 5799000]]);
  H('pixel3axl', 'Google', 'Google Pixel 3a XL', 2019, 5, 3700, 18, 'typec', 'Snapdragon 670', 400, 1.62, 'OLED 6,0" · Kamera 12,2 MP Night Sight · Jack 3,5mm', [[4, 64, 6999000]]);
  H('pixel4', 'Google', 'Google Pixel 4', 2019, 10, 2800, 18, 'typec', 'Snapdragon 855', 390, 1.66, 'OLED 90Hz 5,7" · Motion Sense · Kamera Astrophotography', [[6, 64, 11599000], [6, 128, 13099000]]);
  H('pixel4a5g', 'Google', 'Google Pixel 4a 5G', 2020, 10, 3885, 18, 'typec', 'Snapdragon 765G', 405, 1.62, 'OLED 6,2" · 5G · Dual 12,2 MP', [[6, 128, 7299000]]);
  /* ===== Infinix ===== */
  H('infinixs5', 'Infinix', 'Infinix S5', 2019, 10, 4000, 10, 'microusb', 'Helio P22', 445, 1.02, 'Punch-hole 6,6" · Triple 16 MP · Selfie 32 MP', [[4, 64, 1999000]]);
  H('infinixsmart4', 'Infinix', 'Infinix Smart 4', 2019, 12, 4000, 10, 'microusb', 'Helio A22', 455, 0.88, 'Entry Infinix · Layar 6,6" · Tombol Google Assistant', [[2, 32, 1099000]]);
  H('infinixhot9', 'Infinix', 'Infinix Hot 9', 2020, 3, 5000, 10, 'microusb', 'Helio P22', 445, 1.06, 'Baterai 5.000 mAh · Quad 13 MP · Layar 6,6"', [[4, 64, 1699000]]);
  H('infinixnote7lite', 'Infinix', 'Infinix Note 7 Lite', 2020, 6, 5000, 10, 'microusb', 'Helio P35', 445, 1.06, 'Baterai 5.000 mAh · Quad 48 MP · Layar 6,6"', [[4, 128, 1999000]]);
  H('infinixhot9play', 'Infinix', 'Infinix Hot 9 Play', 2020, 7, 6000, 10, 'microusb', 'Helio A25', 450, 0.96, 'Baterai 6.000 mAh · Dual 13 MP · Layar 6,82"', [[2, 32, 1199000]]);
  H('infinixsmart5', 'Infinix', 'Infinix Smart 5', 2020, 10, 6000, 10, 'microusb', 'Helio A20', 455, 0.90, 'Baterai 6.000 mAh · Layar 6,6" · Entry', [[2, 32, 1249000]]);
  H('infinixzero8', 'Infinix', 'Infinix Zero 8', 2020, 10, 4500, 33, 'typec', 'Helio G90T', 425, 1.40, 'Dual selfie 48 MP · Quad 64 MP · Fast charge 33W', [[8, 128, 3999000]]);
  H('infinixhot10', 'Infinix', 'Infinix Hot 10', 2020, 10, 5200, 18, 'typec', 'Helio G70', 440, 1.14, 'Baterai 5.200 mAh · Quad 16 MP · Layar 90Hz', [[4, 64, 1899000]]);
  H('infinixnote8', 'Infinix', 'Infinix Note 8', 2020, 11, 5200, 18, 'typec', 'Helio G80', 435, 1.22, 'Baterai 5.200 mAh · Quad 64 MP · Layar 6,95"', [[6, 128, 2599000]]);
  /* ===== ASUS ===== */
  H('zenfone6', 'ASUS', 'ASUS Zenfone 6', 2019, 6, 5000, 18, 'typec', 'Snapdragon 855', 400, 1.50, 'Flip camera 48 MP · Baterai 5.000 mAh · Layar penuh 6,4"', [[6, 64, 7499000], [8, 256, 9999000]]);
  /* ===== Sony ===== */
  H('xperia1', 'Sony', 'Sony Xperia 1', 2019, 6, 3330, 18, 'typec', 'Snapdragon 855', 395, 1.52, 'OLED 4K 21:9 · Triple 12 MP · Eye AF', [[6, 128, 12999000]]);
  H('xperia10ii', 'Sony', 'Sony Xperia 10 II', 2020, 7, 3600, 18, 'typec', 'Snapdragon 665', 420, 1.34, 'OLED 21:9 6" · Triple kamera · IP65/68', [[4, 128, 5499000]]);
  H('xperia5ii', 'Sony', 'Sony Xperia 5 II', 2020, 11, 4000, 21, 'typec', 'Snapdragon 865', 405, 1.60, 'OLED 120Hz 21:9 · Triple 12 MP · Jack 3,5mm', [[8, 128, 11999000]]);

  /* ---------- 2. TABLET / IPAD, LAPTOP & KOMPUTER PC (2019/2020 - 2026) ---------- */
  var NON_HP = [
    /* Tablet & iPad */
    { id: 'ipad8', jenis: 'tablet', tahun: 2020, bulanRilis: 9, merek: 'Apple', nama: 'Apple iPad (Gen 8) 10,2"', ram: 3, storage: 128, mah: 8827, watt: 20, kamera: 1.15, harga: 6499000, sewaHarian: 55000, ket: 'Chip A12 Bionic · Freelance +15% · Kuliah/Skripsi +25%' },
    { id: 'ipadair4', jenis: 'tablet', tahun: 2020, bulanRilis: 10, merek: 'Apple', nama: 'Apple iPad Air 4 10,9"', ram: 4, storage: 256, mah: 7606, watt: 20, kamera: 1.32, harga: 10999000, sewaHarian: 90000, ket: 'Chip A14 Bionic · USB-C · Freelance +22% · Konten +15%' },
    { id: 'tabs7', jenis: 'tablet', tahun: 2020, bulanRilis: 8, merek: 'Samsung', nama: 'Samsung Galaxy Tab S7 11"', ram: 6, storage: 128, mah: 8000, watt: 45, kamera: 1.25, harga: 12999000, sewaHarian: 105000, ket: 'Snapdragon 865+ · S-Pen + DeX · Freelance +24%' },
    { id: 'mipad5', jenis: 'tablet', tahun: 2021, bulanRilis: 9, merek: 'Xiaomi', nama: 'Xiaomi Pad 5 11" 120Hz', ram: 6, storage: 256, mah: 8720, watt: 33, kamera: 1.18, harga: 4999000, sewaHarian: 50000, ket: 'Snapdragon 860 · Quad Speaker · Freelance +16%' },
    { id: 'ipadprom1', jenis: 'tablet', tahun: 2021, bulanRilis: 5, merek: 'Apple', nama: 'Apple iPad Pro M1 11"', ram: 8, storage: 256, mah: 7538, watt: 20, kamera: 1.48, harga: 15999000, sewaHarian: 135000, ket: 'Chip Apple M1 · ProMotion 120Hz · Konten +24% · Bisnis +8%' },
    { id: 'tabs8u', jenis: 'tablet', tahun: 2022, bulanRilis: 2, merek: 'Samsung', nama: 'Samsung Galaxy Tab S8 Ultra 14,6"', ram: 12, storage: 256, mah: 11200, watt: 45, kamera: 1.45, harga: 19999000, sewaHarian: 165000, ket: 'Layar AMOLED 14,6" + S-Pen · Freelance +32% · Bisnis +10%' },
    { id: 'mipad6', jenis: 'tablet', tahun: 2023, bulanRilis: 8, merek: 'Xiaomi', nama: 'Xiaomi Pad 6 11" 144Hz', ram: 8, storage: 256, mah: 8840, watt: 33, kamera: 1.24, harga: 4999000, sewaHarian: 55000, ket: 'Snapdragon 870 · 2.8K 144Hz · Freelance +18%' },
    { id: 'tabs9fe', jenis: 'tablet', tahun: 2023, bulanRilis: 10, merek: 'Samsung', nama: 'Samsung Galaxy Tab S9 FE', ram: 6, storage: 128, mah: 8000, watt: 45, kamera: 1.25, harga: 6499000, sewaHarian: 70000, ket: 'S-Pen IP68 · Cocok desain & kasir · Bisnis +6%' },
    { id: 'ipadairm2', jenis: 'tablet', tahun: 2024, bulanRilis: 5, merek: 'Apple', nama: 'Apple iPad Air M2 11"', ram: 8, storage: 128, mah: 7606, watt: 20, kamera: 1.45, harga: 11999000, sewaHarian: 115000, ket: 'Chip Apple M2 · Freelance +26% · Konten +20%' },
    { id: 'ipadprom4', jenis: 'tablet', tahun: 2024, bulanRilis: 5, merek: 'Apple', nama: 'Apple iPad Pro M4 13" Tandem OLED', ram: 16, storage: 512, mah: 10290, watt: 30, kamera: 1.75, harga: 21999000, sewaHarian: 195000, ket: 'Apple M4 · Tipis 5,1mm · Konten +35% · Freelance +40%' },
    { id: 'tabs10u', jenis: 'tablet', tahun: 2024, bulanRilis: 10, merek: 'Samsung', nama: 'Samsung Galaxy Tab S10 Ultra 14,6"', ram: 12, storage: 512, mah: 11200, watt: 45, kamera: 1.60, harga: 20999000, sewaHarian: 185000, ket: 'Galaxy AI · S-Pen · Freelance +38% · Bisnis +12%' },

    /* Laptop Resmi Indonesia (2019/2020 - 2025) */
    { id: 'vivobook14_20', jenis: 'laptop', tahun: 2019, bulanRilis: 11, merek: 'ASUS', nama: 'ASUS VivoBook 14 A412 Ryzen 5', ram: 8, storage: 512, mah: 10500, watt: 45, kamera: 1.0, harga: 7599000, sewaHarian: 70000, ket: 'Ryzen 5 3500U · SSD 512GB · Freelance +20% · Skripsi +30%' },
    { id: 'rog_g14_20', jenis: 'laptop', tahun: 2020, bulanRilis: 6, merek: 'ASUS', nama: 'ASUS ROG Zephyrus G14 RTX 2060', ram: 16, storage: 512, mah: 18000, watt: 180, kamera: 1.15, harga: 23999000, sewaHarian: 190000, ket: 'Ryzen 7 4800HS · AniMe Matrix · Konten +35% · Freelance +42%' },
    { id: 'macbookm1', jenis: 'laptop', tahun: 2020, bulanRilis: 11, merek: 'Apple', nama: 'MacBook Air M1 13,3"', ram: 8, storage: 256, mah: 13500, watt: 30, kamera: 1.25, harga: 16999000, sewaHarian: 140000, ket: 'Revolusi Apple M1 · Baterai 18 jam · Freelance +34% · Bisnis +10%' },
    { id: 'mbp14m1p', jenis: 'laptop', tahun: 2021, bulanRilis: 10, merek: 'Apple', nama: 'MacBook Pro 14" M1 Pro', ram: 16, storage: 512, mah: 15500, watt: 67, kamera: 1.40, harga: 31499000, sewaHarian: 250000, ket: 'Liquid Retina XDR 120Hz · Konten +45% · Freelance +52%' },
    { id: 'macbookm2', jenis: 'laptop', tahun: 2022, bulanRilis: 7, merek: 'Apple', nama: 'MacBook Air M2 13,6"', ram: 8, storage: 256, mah: 14000, watt: 30, kamera: 1.30, harga: 18999000, sewaHarian: 150000, ket: 'MagSafe 3 · Desain baru · Freelance +36% · Konten +28%' },
    { id: 'vivobook14', jenis: 'laptop', tahun: 2023, bulanRilis: 4, merek: 'ASUS', nama: 'ASUS Vivobook Go 14 Ryzen 3', ram: 8, storage: 256, mah: 11000, watt: 45, kamera: 1.0, harga: 6299000, sewaHarian: 65000, ket: 'Ryzen 3 7320U · Ringan 1,38kg · Freelance +18% · Skripsi +28%' },
    { id: 'ideapad3', jenis: 'laptop', tahun: 2023, bulanRilis: 5, merek: 'Lenovo', nama: 'Lenovo IdeaPad Slim 3 Core i5', ram: 8, storage: 512, mah: 12500, watt: 65, kamera: 1.0, harga: 8499000, sewaHarian: 85000, ket: 'Core i5-12450H · SSD 512GB · Freelance +22% · Bisnis +7%' },
    { id: 'rogzephyrus', jenis: 'laptop', tahun: 2024, bulanRilis: 4, merek: 'ASUS', nama: 'ROG Zephyrus G14 OLED RTX 4060', ram: 16, storage: 1024, mah: 19000, watt: 180, kamera: 1.25, harga: 28999000, sewaHarian: 240000, ket: 'Ryzen 9 8945HS · OLED 120Hz · Konten +44% · Freelance +50%' },
    { id: 'macbookm4p', jenis: 'laptop', tahun: 2024, bulanRilis: 11, merek: 'Apple', nama: 'MacBook Pro 14" Apple M4 Pro', ram: 24, storage: 1024, mah: 16000, watt: 96, kamera: 1.50, harga: 32999000, sewaHarian: 280000, ket: 'M4 Pro 24GB RAM · Baterai 22 jam · Freelance +58% · Konten +48%' },
    { id: 'legionpro7', jenis: 'laptop', tahun: 2024, bulanRilis: 6, merek: 'Lenovo', nama: 'Lenovo Legion Pro 7i RTX 4080', ram: 32, storage: 2048, mah: 20000, watt: 240, kamera: 1.25, harga: 42999000, sewaHarian: 340000, ket: 'Core i9-14900HX · RTX 4080 · Freelance +62% · Konten +50%' },

    /* Komputer Desktop PC (2020 - 2025) */
    { id: 'pc_kantor20', jenis: 'pc', tahun: 2020, bulanRilis: 1, merek: 'Rakitan', nama: 'PC Desktop Kantor Core i3 + Monitor 22"', ram: 8, storage: 512, mah: 0, watt: 250, kamera: 1.0, harga: 5850000, sewaHarian: 55000, ket: 'Core i3-9100F · SSD NVMe · Freelance +22% · Bisnis +7%' },
    { id: 'pc_rtx3060', jenis: 'pc', tahun: 2021, bulanRilis: 3, merek: 'Rakitan', nama: 'PC Gaming & Editing RTX 3060 12GB', ram: 16, storage: 1024, mah: 0, watt: 550, kamera: 1.2, harga: 18500000, sewaHarian: 155000, ket: 'Ryzen 5 5600X + RTX 3060 · Konten +36% · Freelance +40%' },
    { id: 'imac24m1', jenis: 'pc', tahun: 2021, bulanRilis: 5, merek: 'Apple', nama: 'Apple iMac 24" 4.5K Retina M1', ram: 8, storage: 512, mah: 0, watt: 143, kamera: 1.35, harga: 22999000, sewaHarian: 180000, ket: 'All-in-One 4.5K Studio · Bisnis +12% · Karisma +12' },
    { id: 'pc_rtx4070s', jenis: 'pc', tahun: 2024, bulanRilis: 1, merek: 'Rakitan', nama: 'PC Creator RTX 4070 Super + Monitor 27" 2K', ram: 32, storage: 2048, mah: 0, watt: 750, kamera: 1.4, harga: 29500000, sewaHarian: 245000, ket: 'Core i7-14700K · Render 4K kilat · Konten +48% · Freelance +55%' },
    { id: 'pc_rtx5090', jenis: 'pc', tahun: 2025, bulanRilis: 2, merek: 'Rakitan', nama: 'PC Workstation Sultan RTX 5090 32GB', ram: 64, storage: 4096, mah: 0, watt: 1000, kamera: 1.5, harga: 78500000, sewaHarian: 520000, ket: 'Ryzen 9 9950X + RTX 5090 · Freelance +65% · Bisnis +18% · Karisma +18' }
  ];

  var HP_LAWAS = (N.daftarGadget || []).filter(function (x) { return x.hanyaSecond; }); /* P221: HP lawas (2017 dst.) hanya dijual di toko bekas */
  var daftarBaru = [];
  for (var i = 0; i < SERI_HP.length; i++) {
    var s = SERI_HP[i];
    for (var j = 0; j < s.varian.length; j++) {
      var v = s.varian[j];
      var ram = v[0], stor = v[1], hrg = v[2], legacyId = v[3] || '';
      var vLbl = (s.merek === 'Apple') ? fmtStor(stor) : (ram + '/' + fmtStor(stor));
      var uid = legacyId || (s.seriId + '_' + ram + '_' + stor);
      daftarBaru.push({
        id: uid,
        seriId: s.seriId,
        seriNama: s.nama,
        varianLabel: vLbl,
        jenis: 'hp',
        tahun: s.tahun,
        tahunRilis: s.tahun,
        bulanRilis: s.bln,
        merek: s.merek,
        nama: s.nama + ' ' + vLbl,
        ram: ram,
        storage: stor,
        mah: s.mah,
        watt: s.watt,
        port: s.port || 'typec',
        chip: s.chip || '',
        maAktif: s.maAktif || 420,
        kamera: s.kam || 1.2,
        harga: hrg,
        ket: s.ket
      });
    }
  }
  for (var k = 0; k < NON_HP.length; k++) {
    var nh = NON_HP[k];
    nh.tahunRilis = nh.tahun;
    daftarBaru.push(nh);
  }
  HP_LAWAS.forEach(function (x) {
    if (x.merek === 'Realme') x.merek = 'realme'; /* P228: satu penulisan brand */
    x.tahunRilis = x.tahun; x.chip = x.chip || ''; x.maAktif = x.maAktif || 380;
    x.seriId = x.id; x.seriNama = x.nama.replace(/\s*\(Charger.*$/, '');
    daftarBaru.push(x);
  });
  N.daftarGadget = daftarBaru;

  /* ---------- 3. TANGGAL RILIS REALISTIS INDONESIA UNTUK MOTOR (hapus duplikat & set tahun+bulanRilis asli) ---------- */
  var RILIS_MOTOR = {
    dazz: [2019, 1], revo: [2019, 1], mio: [2019, 1], beat: [2020, 1], gear: [2020, 11],
    supra: [2019, 1], scoopy: [2020, 11], vario: [2019, 1], mxking: [2019, 1],
    nex2: [2019, 1], address: [2019, 1], genio: [2019, 6],
    nmax: [2019, 12], aerox: [2020, 11], pcx160: [2021, 2], fazzio: [2022, 1], vario160: [2022, 2],
    adv160: [2022, 7], filano: [2023, 1], em1e: [2023, 8], alvacervo: [2023, 5],
    lexi155: [2024, 1], stylo160: [2024, 2], nmaxturbo: [2024, 6], icon: [2024, 10], cuve: [2024, 10],
    pcxroadsync: [2024, 12], aeroxalpha: [2024, 12],
    vespa: [2019, 1], vespasprint: [2019, 1], xmax250: [2022, 11], forza250: [2021, 2], vespagts: [2023, 6],
    satriafu: [2019, 1], cb150r: [2021, 5], klx150: [2019, 1], w175: [2019, 1], crf150l: [2019, 1],
    wr155r: [2019, 12], gsxr150: [2019, 1], cbr150: [2021, 1], r15: [2019, 1], r15m: [2021, 12],
    mt25: [2019, 10], cbr250: [2019, 1], cbr250sp: [2020, 8], ninja250: [2019, 1], r25: [2019, 1],
    zx25r: [2020, 7], zx25rr: [2022, 10], vespa946: [2024, 2],
    zx4rr: [2023, 3], zx6r: [2023, 7], zx10r: [2021, 6], harleysport: [2022, 8],
    r1m: [2020, 1], cbr1000: [2020, 8], h2: [2019, 1], s1000rr: [2020, 1], panigalev4: [2020, 1],
    vario160_27: [2027, 2], nmax_27: [2027, 6], pcx160_28: [2028, 3]
  };
  var seenM = {};
  N.motor = (N.motor || []).filter(function (m) {
    if (seenM[m.id]) return false;
    seenM[m.id] = true;
    var r = RILIS_MOTOR[m.id];
    if (r) { m.tahun = r[0]; m.bulanRilis = r[1]; }
    else { m.tahun = m.tahun || 2020; m.bulanRilis = m.bulanRilis || 1; }
    return true;
  });

  /* ---------- 4. TANGGAL RILIS REALISTIS INDONESIA UNTUK MOBIL ---------- */
  var RILIS_MOBIL = {
    granmax: [2019, 1], carry: [2019, 4], l300: [2019, 1], traga: [2019, 1], triton: [2019, 7], hilux: [2024, 10],
    calya: [2019, 9], sigra: [2019, 9], ayla: [2020, 3], agya: [2020, 3], brio: [2019, 1],
    xenia: [2019, 1], avanza: [2019, 1], terios: [2019, 1], rush: [2019, 1], xpander: [2019, 1],
    innova: [2019, 1], hiace: [2019, 7], fortuner: [2020, 10], pajerosport: [2021, 2], hiluxdc: [2020, 8],
    camry: [2019, 1], bmw330i: [2019, 7], alphard: [2019, 1], porsche911: [2019, 10], mercg63: [2019, 1],
    palisade: [2020, 12], raize: [2021, 4], staria: [2021, 8], brv: [2021, 9], civicrs: [2021, 10],
    veloz: [2021, 11], creta: [2021, 11], hrv: [2022, 3], ioniq5: [2022, 3], ertiga: [2022, 6],
    stargazer: [2022, 7], airev: [2022, 8], gr86: [2022, 8], zenix: [2022, 11],
    yariscross: [2023, 5], xl7: [2023, 6], crv: [2023, 8], binguoev: [2023, 12],
    atto3: [2024, 1], bydseal: [2024, 1], jimny: [2024, 2], vellfire: [2024, 2],
    model3: [2024, 3], cloudev: [2024, 5], lexuslm: [2024, 5], bydm6: [2024, 7], landcruiser: [2022, 1],
    sealion7: [2025, 2], hrvhev26: [2025, 6], avanzahev27: [2027, 3], zenix27: [2027, 7], fortuner28: [2028, 4]
  };
  (N.mobil || []).forEach(function (c) {
    var r = RILIS_MOBIL[c.id];
    if (r) { c.tahun = r[0]; c.bulanRilis = r[1]; }
    else { c.tahun = c.tahun || 2020; c.bulanRilis = c.bulanRilis || 1; }
  });

  /* ---------- 5. KONSOL GAME & KASET DENGAN TANGGAL RILIS ASLI ---------- */
  var RILIS_KONSOL = {
    ps1: [1996, 1], ps2: [2004, 1], ps3: [2010, 1], ps4: [2017, 1],
    ps5: [2021, 1], ps5disc: [2021, 1] /* PS5 resmi Sony Indonesia mulai 22 Januari 2021! */
  };
  (N.konsolGame || []).forEach(function (k) {
    var r = RILIS_KONSOL[k.id];
    if (r) { k.tahunRilis = r[0]; k.bulanRilis = r[1]; }
  });
  var RILIS_GAME = {
    g_ps4_gowr: [2022, 11], g_ps4_rdr2: [2018, 10], g_ps4_fc24: [2023, 9], g_ps4_fc25: [2024, 9],
    g_ps4_got: [2020, 7], g_ps4_witcher3: [2016, 8], g_ps4_p5r: [2020, 3], g_ps4_bloodborne: [2015, 3],
    g_ps4_uncharted4: [2016, 5], g_ps4_hzd: [2017, 2],
    g_ps5_demons: [2021, 1], g_ps5_gt7: [2022, 3], g_ps5_fc24: [2023, 9], g_ps5_spider2: [2023, 10],
    g_ps5_cyberpunk: [2023, 12], g_ps5_ff7r: [2024, 2], g_ps5_elden: [2024, 6], g_ps5_wukong: [2024, 8],
    g_ps5_astro: [2024, 9], g_ps5_fc26: [2025, 9]
  };
  (N.gameKonsol || []).forEach(function (gm) {
    var r = RILIS_GAME[gm.id];
    if (r) { gm.tahun = r[0]; gm.bulanRilis = r[1]; }
    else { gm.tahun = gm.tahun || 2015; gm.bulanRilis = gm.bulanRilis || 1; }
  });

  /* ---------- 6. DAMPAK NYATA SEMUA BARANG RUMAH (POIN 13: ZERO ITEM PAJANGAN) ---------- */
  var DAMPAK_RUMAH = {
    kipas: '💤 Tidur +5% lebih nyenyak saat tanpa AC',
    kulkas: '🥤 Minum di rumah lebih hemat & segar (+5% minum)',
    dispenser: '💧 Air minum di rumah 100% gratis',
    tv: '⚡ Istirahat & santai +15% pulih stamina',
    ps5: '🎮 Main PS5 pulih +20 stamina/jam & hilangkan stres · Bisa disewakan',
    ps5disc: '🎮 Main PS5 Disc + kaset Blu-ray · Pulih +20 stamina/jam · Sewa harian',
    kaset: '💿 Koleksi game PS5 original · Main game makin seru & turunkan stres',
    airpurifier: '❤️ Kesehatan +3%/hr · Tidur +6% lebih segar',
    microwave: '🍱 Makan di rumah +10% lebih kenyang',
    polygon: '🚴 Kesehatan +3%/hr · Bisa disewakan Rp55rb/hr',
    ac: '❄️ Tidur +18% lebih nyenyak · Cegah kepanasan',
    springbed: '🛏️ Tidur +16% pulih lebih bugar & sehat',
    sofa: '🛋️ Santai di rumah +20% cepat pulih stamina',
    mejamakan: '🍽️ Makan di rumah +15% kenyang · Pasangan +2 bahagia/hr',
    mesincuci: '🧺 Hemat biaya cuci · Pasangan +2 bahagia/hr · +2 Karisma',
    kulkas2: '🧊 Minum dingin di rumah +10% · Stok dapur lebih awet',
    tv55: '📺 Main PS & nonton +28% stamina · +4 Karisma',
    waterheater: '🚿 Mandi air hangat +12 stamina ekstra & −8 stres',
    hometheater: '🎬 Stres −6/hr · Nonton TV/PS makin rileks',
    kursipijat: '💆 Santai +45% stamina · Stres −10/hr · Pasangan +3/hr',
    lemari3pintu: '🚪 +4 Karisma · Baju selalu rapi & awet',
    mejakerja: '💼 Upah Freelance +12% · Progres Skripsi +15%',
    rakbuku: '📚 Progres Skripsi +12% · Laba Bisnis +4%',
    sofabed: '🛋️ Santai +15% stamina · Tamu betah',
    cctvwifi: '🛡️ Keamanan rumah (cegah maling) · Stres −4/hr',
    smartlock: '🔐 Anti bobol 100% · Stres −5/hr · +3 Karisma',
    dehumidifier: '🌬️ Kesehatan +3%/hr · Cegah sakit saat musim hujan',
    ovenlistrik: '🥐 Makan di rumah +12% kenyang · Pasangan +2/hr',
    treadmill: '🏃 Olahraga +9 kesehatan · Cegah obesitas BMI',
    gensetmini: '⚡ Cadangan daya darurat saat mati lampu · Sewa Rp120rb/hr',
    ricecooker: '🍚 Masak nasi sendiri · Makan di rumah +14% kenyang',
    karpet: '🧶 Santai rebahan +8% stamina lebih cepat',
    kompor: '🔥 Masak lengkap · Makan di rumah +20% kenyang',
    airfryer: '🍗 Makan di rumah +12% kenyang & lebih sehat',
    blender: '🧃 Minum jus sehat · Kesehatan +2%/hr',
    mesinkopirumah: '☕ Seduh kopi di rumah gratis (+18 stamina)',
    robotvacuum: '🤖 Rumah bersih otomatis · Stres −5/hr · Pasangan +2/hr',
    ringlight: '📸 Jangkauan & endorse sosmed +15%',
    speakerjbl: '🎵 Stres −5/hr · Santai di kamar +10% stamina',
    kursigaming: '🎮 Main game & kerja laptop +14% stamina & +6% freelance',
    smartwatch: '⌚ Order ojol masuk +6% cepat · Kesehatan +2%/hr · +3 Karisma',
    osmoaction: '🎥 Jangkauan & endorse sosmed +35% · Sewa Rp95rb/hr',
    proyektor: '📽️ Santai nonton +18% stamina · Sewa Rp65rb/hr',
    slowjuicer: '🥤 Jus cold-press · Kesehatan +3%/hr',
    ketelkopi: '☕ Kopi manual brew di rumah (+14 stamina)',
    panciset: '🍳 Makan di rumah +10% kenyang & lebih hemat',
    mejarias: '💄 Pasangan +4 bahagia/hr · +4 Karisma',
    cerminled: '🪞 Konten OOTD +8% · +4 Karisma',
    vakumkasur: '🛏️ Tidur +5% lebih sehat · Kesehatan +2%/hr',
    micwireless: '🎙️ Jangkauan & endorse sosmed +12%',
    lampugantung: '💡 Pasangan +3 bahagia/hr · Stres −3/hr · +3 Karisma'
  };
  (N.barangRumah || []).forEach(function (b) {
    if (DAMPAK_RUMAH[b.id]) b.dampak = DAMPAK_RUMAH[b.id];
    else if (!b.dampak) b.dampak = '✨ ' + (b.ket || 'Meningkatkan kenyamanan & nilai properti rumah');
  });

  /* P271 (Tahap 2): Lengkapi Agen Motor Bekas & Mobil Bekas dengan KESELURUHAN model rilis + helper filter tahun rilis ketat */
  N.sudahRilis = function (item, thn, bln) {
    if (!item) return true;
    var rT = +(item.tahunRilis || (Array.isArray(item.tahun) ? item.tahun[0] : item.tahun) || 2019);
    var rB = +(item.bulanRilis || 1);
    return rT < thn || (rT === thn && rB <= (bln || 12));
  };
  var adaMtrB = {};
  (N.motorBekas || []).forEach(function (x) { adaMtrB[x.id] = 1; adaMtrB[String(x.id).replace(/-bekas$/, '')] = 1; });
  N.motorBekas = N.motorBekas || [];
  (N.motor || []).forEach(function (m) {
    if (adaMtrB[m.id]) return;
    adaMtrB[m.id] = 1;
    var thM = m.tahun || 2020;
    N.motorBekas.push({
      id: m.id,
      nama: m.nama + ' (bekas)',
      tahun: [thM, Math.max(thM, 2028)],
      bulanRilis: m.bulanRilis || 1,
      min: Math.round((m.harga * 0.52) / 100000) * 100000,
      maks: Math.round((m.harga * 0.78) / 100000) * 100000,
      kml: m.kml || 45,
      bbm: m.bbm || 'pertalite',
      tangki: m.tangki || 4.5,
      jarakPenuh: m.jarakPenuh || 0,
      kelas: m.kelas || 'harian'
    });
  });
  var adaMblB = {};
  (N.mobilBekas || []).forEach(function (x) { adaMblB[x.id] = 1; adaMblB[String(x.id).replace(/-bekas$/, '')] = 1; });
  N.mobilBekas = N.mobilBekas || [];
  (N.mobil || []).forEach(function (c) {
    if (adaMblB[c.id]) return;
    adaMblB[c.id] = 1;
    var thC = c.tahun || 2020;
    N.mobilBekas.push({
      id: c.id,
      nama: c.nama + ' (bekas)',
      tahun: [thC, Math.max(thC, 2028)],
      bulanRilis: c.bulanRilis || 1,
      min: Math.round((c.harga * 0.54) / 500000) * 500000,
      maks: Math.round((c.harga * 0.80) / 500000) * 500000,
      kml: c.kml || 12,
      bbm: c.bbm || 'pertalite',
      tangki: c.tangki || 45,
      kursi: c.kursi || 5,
      muat: c.muat || 0,
      bentuk: c.bentuk || 'mpv',
      kelas: c.kelas || 'keluarga'
    });
  });
})(typeof window !== 'undefined' ? window : this);
