/* js/data/game_wifi.js — P86 (Fase E): 300 Judul Game (50 PS1, 50 PS2, 50 PS3, 50 PS4, 50 PS5, 50 PC) & WiFi Multi-Provider Indonesia dengan Update Harga Tahunan + Kegunaan Nyata */
(function (g) {
  'use strict';

  /* Helper ringkas membangun daftar 50 game per platform dari tuple [id, nama, tahun, harga, genre, stamina, stres] */
  function bangunGame(konsol, rows) {
    return rows.map(function (r) {
      return {
        id: r[0], nama: r[1], konsol: konsol, tahun: r[2], harga: r[3],
        genre: r[4], stamina: r[5], stres: r[6] || 10,
        format: konsol === 'pc' ? 'Steam / Digital PC' : ('Disc / Kaset ' + konsol.toUpperCase()),
        gbDownload: konsol === 'pc' || konsol === 'ps5' ? 4.5 : konsol === 'ps4' ? 3.2 : konsol === 'ps3' ? 1.5 : 0.4,
        ket: konsol.toUpperCase() + ' · ' + r[4] + ' (' + r[2] + ')'
      };
    });
  }

  var GAME_PS1 = bangunGame('ps1', [
    ['ps1_ctr', 'Crash Team Racing (CTR)', 1999, 65000, 'Balapan', 14, 14],
    ['ps1_pepsiman', 'Pepsiman', 1999, 55000, 'Aksi', 12, 12],
    ['ps1_hmbtn', 'Harvest Moon: Back to Nature', 1999, 85000, 'Simulasi', 16, 18],
    ['ps1_we2002', 'Winning Eleven 2002', 2002, 70000, 'Olahraga', 15, 14],
    ['ps1_tekken3', 'Tekken 3', 1998, 75000, 'Fighting', 14, 13],
    ['ps1_vigilante8', 'Vigilante 8: 2nd Offense', 1999, 65000, 'Aksi', 13, 12],
    ['ps1_re2', 'Resident Evil 2', 1998, 80000, 'Horor', 14, 11],
    ['ps1_re3', 'Resident Evil 3: Nemesis', 1999, 80000, 'Horor', 14, 11],
    ['ps1_ff7', 'Final Fantasy VII', 1997, 95000, 'RPG', 17, 16],
    ['ps1_ff8', 'Final Fantasy VIII', 1999, 90000, 'RPG', 16, 15],
    ['ps1_ff9', 'Final Fantasy IX', 2000, 90000, 'RPG', 16, 16],
    ['ps1_mgs1', 'Metal Gear Solid', 1998, 85000, 'Stealth', 15, 14],
    ['ps1_crash3', 'Crash Bandicoot: Warped', 1998, 70000, 'Platformer', 14, 14],
    ['ps1_crashbash', 'Crash Bash', 2000, 65000, 'Party', 14, 15],
    ['ps1_gt2', 'Gran Turismo 2', 1999, 75000, 'Balapan', 15, 13],
    ['ps1_suikoden2', 'Suikoden II', 1998, 95000, 'RPG', 17, 17],
    ['ps1_digimon3', 'Digimon World 3', 2002, 80000, 'RPG', 15, 15],
    ['ps1_digimonrumble', 'Digimon Rumble Arena', 2001, 65000, 'Fighting', 13, 14],
    ['ps1_bishi', 'Bishi Bashi Special', 2000, 60000, 'Party', 14, 16],
    ['ps1_nascar', 'NASCAR Rumble', 2000, 65000, 'Balapan', 14, 14],
    ['ps1_roadrash', 'Road Rash: Jailbreak', 2000, 60000, 'Balapan', 13, 13],
    ['ps1_twisted2', 'Twisted Metal 2', 1996, 65000, 'Aksi', 13, 12],
    ['ps1_silenthill', 'Silent Hill', 1999, 85000, 'Horor', 14, 10],
    ['ps1_dinocrisis2', 'Dino Crisis 2', 2000, 75000, 'Aksi', 14, 12],
    ['ps1_castlevania', 'Castlevania: Symphony of the Night', 1997, 90000, 'Aksi RPG', 16, 15],
    ['ps1_chronocross', 'Chrono Cross', 1999, 85000, 'RPG', 16, 16],
    ['ps1_xenogears', 'Xenogears', 1998, 85000, 'RPG', 16, 15],
    ['ps1_legenddragoon', 'The Legend of Dragoon', 1999, 80000, 'RPG', 15, 15],
    ['ps1_breathfire4', 'Breath of Fire IV', 2000, 80000, 'RPG', 15, 15],
    ['ps1_fftactics', 'Final Fantasy Tactics', 1997, 85000, 'Strategi', 15, 14],
    ['ps1_megamanx4', 'Mega Man X4', 1997, 70000, 'Aksi', 14, 13],
    ['ps1_megamanx6', 'Mega Man X6', 2001, 70000, 'Aksi', 13, 12],
    ['ps1_spyro3', 'Spyro: Year of the Dragon', 2000, 70000, 'Platformer', 14, 15],
    ['ps1_tenchu2', 'Tenchu 2: Birth of the Stealth Assassins', 2000, 75000, 'Stealth', 14, 13],
    ['ps1_syphon', 'Syphon Filter 2', 2000, 70000, 'Aksi', 13, 12],
    ['ps1_driver2', 'Driver 2', 2000, 70000, 'Balapan', 14, 13],
    ['ps1_thps2', 'Tony Hawk\'s Pro Skater 2', 2000, 75000, 'Olahraga', 15, 15],
    ['ps1_bloodyroar2', 'Bloody Roar 2', 1999, 70000, 'Fighting', 14, 13],
    ['ps1_rival', 'Rival Schools', 1998, 65000, 'Fighting', 13, 13],
    ['ps1_mvc', 'Marvel vs. Capcom', 1999, 75000, 'Fighting', 14, 14],
    ['ps1_jackiechan', 'Jackie Chan Stuntmaster', 2000, 70000, 'Aksi', 14, 14],
    ['ps1_hercules', 'Disney\'s Hercules', 1997, 60000, 'Platformer', 13, 14],
    ['ps1_tarzan', 'Disney\'s Tarzan', 1999, 60000, 'Platformer', 13, 14],
    ['ps1_yugiohfm', 'Yu-Gi-Oh! Forbidden Memories', 1999, 75000, 'Kartu', 14, 14],
    ['ps1_brigandine', 'Brigandine: Legend of Forsena', 1998, 85000, 'Strategi', 16, 15],
    ['ps1_parasite2', 'Parasite Eve II', 1999, 80000, 'Horor RPG', 14, 12],
    ['ps1_tombraider2', 'Tomb Raider II', 1997, 70000, 'Petualangan', 14, 13],
    ['ps1_chocobo', 'Chocobo Racing', 1999, 65000, 'Balapan', 13, 15],
    ['ps1_metalslugx', 'Metal Slug X', 2001, 70000, 'Aksi', 14, 14],
    ['ps1_superhot', 'Super Shot Soccer', 2002, 60000, 'Olahraga', 13, 14]
  ]);

  var GAME_PS2 = bangunGame('ps2', [
    ['ps2_gtasa', 'GTA: San Andreas', 2004, 110000, 'Open World', 18, 18],
    ['ps2_gtavc', 'GTA: Vice City', 2002, 95000, 'Open World', 16, 16],
    ['ps2_downhill', 'Downhill Domination', 2003, 95000, 'Balapan', 17, 18],
    ['ps2_bully', 'Bully', 2006, 100000, 'Open World', 17, 17],
    ['ps2_re4', 'Resident Evil 4', 2005, 115000, 'Aksi Horor', 18, 16],
    ['ps2_gow1', 'God of War', 2005, 110000, 'Aksi', 18, 16],
    ['ps2_gow2', 'God of War II', 2007, 120000, 'Aksi', 19, 17],
    ['ps2_pes6', 'Pro Evolution Soccer 6', 2006, 90000, 'Olahraga', 16, 16],
    ['ps2_we10', 'Winning Eleven 10', 2006, 85000, 'Olahraga', 16, 16],
    ['ps2_nfsmw', 'Need for Speed: Most Wanted', 2005, 110000, 'Balapan', 18, 17],
    ['ps2_nfsu2', 'Need for Speed: Underground 2', 2004, 100000, 'Balapan', 17, 17],
    ['ps2_burnout3', 'Burnout 3: Takedown', 2004, 95000, 'Balapan', 17, 16],
    ['ps2_gt4', 'Gran Turismo 4', 2004, 105000, 'Balapan', 17, 15],
    ['ps2_black', 'BLACK', 2006, 95000, 'FPS', 16, 14],
    ['ps2_basara2', 'Sengoku Basara 2 Heroes', 2007, 105000, 'Aksi', 17, 17],
    ['ps2_dw5', 'Dynasty Warriors 5', 2005, 95000, 'Aksi', 16, 15],
    ['ps2_mortalshaolin', 'Mortal Kombat: Shaolin Monks', 2005, 105000, 'Aksi', 17, 17],
    ['ps2_tekken5', 'Tekken 5', 2005, 100000, 'Fighting', 16, 15],
    ['ps2_smackdown', 'WWE SmackDown! Here Comes the Pain', 2003, 95000, 'Olahraga', 16, 16],
    ['ps2_dbzbt3', 'Dragon Ball Z: Budokai Tenkaichi 3', 2007, 115000, 'Fighting', 18, 17],
    ['ps2_narutou5', 'Naruto Shippuden: Ultimate Ninja 5', 2007, 105000, 'Fighting', 17, 16],
    ['ps2_ff10', 'Final Fantasy X', 2001, 110000, 'RPG', 18, 17],
    ['ps2_ff12', 'Final Fantasy XII', 2006, 110000, 'RPG', 18, 16],
    ['ps2_kh2', 'Kingdom Hearts II', 2005, 115000, 'Aksi RPG', 18, 18],
    ['ps2_p4', 'Persona 4', 2008, 120000, 'RPG', 19, 18],
    ['ps2_p3fes', 'Persona 3 FES', 2007, 115000, 'RPG', 18, 17],
    ['ps2_mgs3', 'Metal Gear Solid 3: Snake Eater', 2004, 115000, 'Stealth', 18, 16],
    ['ps2_dmc3', 'Devil May Cry 3: Special Edition', 2006, 105000, 'Aksi', 17, 15],
    ['ps2_sotc', 'Shadow of the Colossus', 2005, 115000, 'Petualangan', 18, 17],
    ['ps2_okami', 'Okami', 2006, 110000, 'Petualangan', 17, 18],
    ['ps2_sh2', 'Silent Hill 2', 2001, 110000, 'Horor', 16, 13],
    ['ps2_fatalframe2', 'Fatal Frame II: Crimson Butterfly', 2003, 100000, 'Horor', 15, 12],
    ['ps2_guitarhero3', 'Guitar Hero III: Legends of Rock', 2007, 105000, 'Musik', 17, 18],
    ['ps2_hmoawl', 'Harvest Moon: A Wonderful Life SE', 2004, 95000, 'Simulasi', 16, 18],
    ['ps2_warrior', 'The Warriors', 2005, 105000, 'Aksi', 17, 16],
    ['ps2_godhand', 'God Hand', 2006, 100000, 'Aksi', 17, 16],
    ['ps2_defjam', 'Def Jam: Fight for NY', 2004, 110000, 'Fighting', 17, 17],
    ['ps2_midnight3', 'Midnight Club 3: DUB Edition Remix', 2006, 100000, 'Balapan', 17, 16],
    ['ps2_onimusha3', 'Onimusha 3: Demon Siege', 2004, 95000, 'Aksi', 16, 15],
    ['ps2_dq8', 'Dragon Quest VIII', 2004, 110000, 'RPG', 18, 17],
    ['ps2_suikoden5', 'Suikoden V', 2006, 105000, 'RPG', 17, 16],
    ['ps2_yakuza2', 'Yakuza 2', 2006, 105000, 'Aksi', 17, 16],
    ['ps2_hitmanbm', 'Hitman: Blood Money', 2006, 100000, 'Stealth', 16, 15],
    ['ps2_splinterct', 'Splinter Cell: Chaos Theory', 2005, 95000, 'Stealth', 16, 14],
    ['ps2_jak3', 'Jak 3', 2004, 90000, 'Platformer', 16, 16],
    ['ps2_ratchet3', 'Ratchet & Clank: Up Your Arsenal', 2004, 95000, 'Platformer', 16, 16],
    ['ps2_prince2t', 'Prince of Persia: The Two Thrones', 2005, 95000, 'Petualangan', 16, 15],
    ['ps2_rumbleracing', 'Rumble Racing', 2001, 85000, 'Balapan', 15, 16],
    ['ps2_mohvanguard', 'Medal of Honor: Vanguard', 2007, 90000, 'FPS', 15, 14],
    ['ps2_spongebob', 'SpongeBob: Battle for Bikini Bottom', 2003, 85000, 'Platformer', 15, 17]
  ]);

  var GAME_PS3 = bangunGame('ps3', [
    ['ps3_gta5', 'Grand Theft Auto V (PS3)', 2013, 195000, 'Open World', 20, 19],
    ['ps3_tlou', 'The Last of Us', 2013, 210000, 'Aksi', 21, 19],
    ['ps3_uncharted2', 'Uncharted 2: Among Thieves', 2009, 175000, 'Petualangan', 19, 18],
    ['ps3_uncharted3', 'Uncharted 3: Drake\'s Deception', 2011, 180000, 'Petualangan', 19, 18],
    ['ps3_gow3', 'God of War III', 2010, 195000, 'Aksi', 20, 18],
    ['ps3_rdr1', 'Red Dead Redemption', 2010, 200000, 'Open World', 20, 19],
    ['ps3_pes2013', 'Pro Evolution Soccer 2013', 2012, 165000, 'Olahraga', 19, 19],
    ['ps3_pes2018', 'Pro Evolution Soccer 2018', 2017, 185000, 'Olahraga', 19, 19],
    ['ps3_fifa19', 'FIFA 19 Legacy Edition', 2018, 185000, 'Olahraga', 18, 18],
    ['ps3_mgs4', 'Metal Gear Solid 4: Guns of the Patriots', 2008, 190000, 'Stealth', 19, 17],
    ['ps3_skyrim', 'The Elder Scrolls V: Skyrim', 2011, 195000, 'RPG', 20, 19],
    ['ps3_darksouls', 'Dark Souls', 2011, 190000, 'Aksi RPG', 19, 15],
    ['ps3_demonsouls', 'Demon\'s Souls', 2009, 185000, 'Aksi RPG', 18, 14],
    ['ps3_batmanac', 'Batman: Arkham City', 2011, 180000, 'Aksi', 19, 18],
    ['ps3_ac2', 'Assassin\'s Creed II', 2009, 170000, 'Petualangan', 19, 18],
    ['ps3_ac4', 'Assassin\'s Creed IV: Black Flag', 2013, 185000, 'Open World', 19, 19],
    ['ps3_codbo2', 'Call of Duty: Black Ops II', 2012, 185000, 'FPS', 19, 17],
    ['ps3_codmw2', 'Call of Duty: Modern Warfare 2', 2009, 175000, 'FPS', 18, 17],
    ['ps3_bf4', 'Battlefield 4', 2013, 175000, 'FPS', 18, 17],
    ['ps3_farcry3', 'Far Cry 3', 2012, 180000, 'FPS', 19, 18],
    ['ps3_bioshockinf', 'BioShock Infinite', 2013, 180000, 'FPS', 19, 18],
    ['ps3_gt6', 'Gran Turismo 6', 2013, 185000, 'Balapan', 19, 17],
    ['ps3_nfsrivals', 'Need for Speed: Rivals', 2013, 170000, 'Balapan', 18, 17],
    ['ps3_burnoutp', 'Burnout Paradise', 2008, 160000, 'Balapan', 18, 18],
    ['ps3_heavyrain', 'Heavy Rain', 2010, 170000, 'Drama', 18, 17],
    ['ps3_beyond2s', 'Beyond: Two Souls', 2013, 175000, 'Drama', 18, 17],
    ['ps3_infamous2', 'inFAMOUS 2', 2011, 175000, 'Aksi', 18, 18],
    ['ps3_killzone3', 'Killzone 3', 2011, 170000, 'FPS', 18, 16],
    ['ps3_lbp2', 'LittleBigPlanet 2', 2011, 165000, 'Platformer', 17, 19],
    ['ps3_journey', 'Journey', 2012, 160000, 'Indie', 17, 20],
    ['ps3_ni_no_kuni', 'Ni no Kuni: Wrath of the White Witch', 2013, 190000, 'RPG', 19, 19],
    ['ps3_p5_ps3', 'Persona 5 (PS3)', 2016, 220000, 'RPG', 21, 20],
    ['ps3_ff13', 'Final Fantasy XIII', 2010, 175000, 'RPG', 18, 17],
    ['ps3_mass2', 'Mass Effect 2', 2011, 180000, 'RPG', 19, 18],
    ['ps3_falloutnv', 'Fallout: New Vegas', 2010, 180000, 'RPG', 19, 18],
    ['ps3_portal2', 'Portal 2', 2011, 175000, 'Puzzle', 18, 19],
    ['ps3_deadspace2', 'Dead Space 2', 2011, 175000, 'Horor', 18, 15],
    ['ps3_re5', 'Resident Evil 5', 2009, 165000, 'Aksi Horor', 18, 17],
    ['ps3_re6', 'Resident Evil 6', 2012, 170000, 'Aksi', 17, 16],
    ['ps3_tombraider', 'Tomb Raider (2013)', 2013, 180000, 'Petualangan', 19, 18],
    ['ps3_sleepingdogs', 'Sleeping Dogs', 2012, 175000, 'Open World', 19, 18],
    ['ps3_watchdogs', 'Watch Dogs', 2014, 175000, 'Open World', 18, 17],
    ['ps3_mgsv', 'Metal Gear Solid V: Phantom Pain', 2015, 200000, 'Stealth', 20, 18],
    ['ps3_naruto3', 'Naruto Storm 3 Full Burst', 2013, 180000, 'Fighting', 18, 18],
    ['ps3_tekken6', 'Tekken 6', 2009, 170000, 'Fighting', 18, 17],
    ['ps3_tekkentag2', 'Tekken Tag Tournament 2', 2012, 180000, 'Fighting', 18, 18],
    ['ps3_mk9', 'Mortal Kombat (Komplete Edition)', 2012, 175000, 'Fighting', 18, 17],
    ['ps3_dmc4', 'Devil May Cry 4', 2008, 170000, 'Aksi', 18, 17],
    ['ps3_minecraft', 'Minecraft: PlayStation 3 Edition', 2013, 170000, 'Sandbox', 18, 20],
    ['ps3_diablo3', 'Diablo III: Ultimate Evil Edition', 2014, 185000, 'Aksi RPG', 19, 18]
  ]);

  var GAME_PS4 = bangunGame('ps4', [
    ['ps4_gow', 'God of War (2018)', 2018, 349000, 'Aksi', 23, 21],
    ['ps4_rdr2', 'Red Dead Redemption 2', 2018, 429000, 'Open World', 24, 22],
    ['ps4_spiderman', 'Marvel\'s Spider-Man', 2018, 349000, 'Open World', 23, 22],
    ['ps4_ghost', 'Ghost of Tsushima', 2020, 489000, 'Open World', 24, 23],
    ['ps4_tlou2', 'The Last of Us Part II', 2020, 469000, 'Aksi', 23, 20],
    ['ps4_witcher3', 'The Witcher 3: Wild Hunt GOTY', 2016, 299000, 'RPG', 24, 22],
    ['ps4_bloodborne', 'Bloodborne', 2015, 279000, 'Aksi RPG', 22, 18],
    ['ps4_sekiro', 'Sekiro: Shadows Die Twice', 2019, 449000, 'Aksi', 23, 18],
    ['ps4_eldenring', 'Elden Ring (PS4)', 2022, 649000, 'Aksi RPG', 25, 20],
    ['ps4_pes2021', 'eFootball PES 2021 Season Update', 2020, 299000, 'Olahraga', 22, 22],
    ['ps4_fifa23', 'FIFA 23', 2022, 499000, 'Olahraga', 22, 21],
    ['ps4_fc24', 'EA Sports FC 24 (PS4)', 2023, 599000, 'Olahraga', 22, 21],
    ['ps4_gta5', 'Grand Theft Auto V Premium', 2014, 329000, 'Open World', 22, 21],
    ['ps4_uncharted4', 'Uncharted 4: A Thief\'s End', 2016, 289000, 'Petualangan', 22, 21],
    ['ps4_hzd', 'Horizon Zero Dawn Complete', 2017, 279000, 'Open World', 22, 21],
    ['ps4_p5r', 'Persona 5 Royal', 2020, 479000, 'RPG', 24, 23],
    ['ps4_ff7r', 'Final Fantasy VII Remake', 2020, 489000, 'Aksi RPG', 23, 22],
    ['ps4_re2r', 'Resident Evil 2 Remake', 2019, 329000, 'Horor', 22, 19],
    ['ps4_re4r', 'Resident Evil 4 Remake (PS4)', 2023, 629000, 'Aksi Horor', 24, 21],
    ['ps4_revillage', 'Resident Evil Village', 2021, 459000, 'Horor', 22, 19],
    ['ps4_mhw', 'Monster Hunter: World Iceborne', 2019, 389000, 'Aksi RPG', 23, 21],
    ['ps4_nier', 'NieR: Automata YoRHa Edition', 2019, 349000, 'Aksi RPG', 22, 21],
    ['ps4_ds3', 'Dark Souls III: Fire Fades', 2017, 329000, 'Aksi RPG', 22, 18],
    ['ps4_detroit', 'Detroit: Become Human', 2018, 299000, 'Drama', 21, 21],
    ['ps4_deathstranding', 'Death Stranding', 2019, 369000, 'Petualangan', 21, 20],
    ['ps4_daysgone', 'Days Gone', 2019, 329000, 'Open World', 21, 20],
    ['ps4_infamousss', 'inFAMOUS Second Son', 2014, 249000, 'Aksi', 20, 20],
    ['ps4_batmanak', 'Batman: Arkham Knight', 2015, 269000, 'Aksi', 21, 20],
    ['ps4_acodyssey', 'Assassin\'s Creed Odyssey', 2018, 329000, 'Open World', 22, 21],
    ['ps4_acvalhalla', 'Assassin\'s Creed Valhalla', 2020, 449000, 'Open World', 22, 20],
    ['ps4_farcry6', 'Far Cry 6', 2021, 429000, 'FPS', 21, 20],
    ['ps4_codmw', 'Call of Duty: Modern Warfare', 2019, 449000, 'FPS', 21, 19],
    ['ps4_bf1', 'Battlefield 1', 2016, 259000, 'FPS', 21, 19],
    ['ps4_doom_et', 'DOOM Eternal', 2020, 399000, 'FPS', 22, 20],
    ['ps4_tekken7', 'Tekken 7 Definitive', 2017, 329000, 'Fighting', 21, 20],
    ['ps4_mk11', 'Mortal Kombat 11 Ultimate', 2020, 369000, 'Fighting', 21, 20],
    ['ps4_naruto4', 'Naruto Storm 4: Road to Boruto', 2017, 319000, 'Fighting', 21, 21],
    ['ps4_dbzkakarot', 'Dragon Ball Z: Kakarot', 2020, 399000, 'Aksi RPG', 21, 21],
    ['ps4_yakuza0', 'Yakuza 0', 2017, 279000, 'Aksi', 22, 22],
    ['ps4_yakuzalad', 'Yakuza: Like a Dragon', 2020, 429000, 'RPG', 22, 22],
    ['ps4_ittakestwo', 'It Takes Two', 2021, 449000, 'Co-op', 23, 24],
    ['ps4_overcooked', 'Overcooked! All You Can Eat', 2021, 349000, 'Party', 21, 23],
    ['ps4_gtsport', 'Gran Turismo Sport', 2017, 279000, 'Balapan', 21, 20],
    ['ps4_nfsheat', 'Need for Speed Heat', 2019, 349000, 'Balapan', 21, 20],
    ['ps4_ctrnf', 'Crash Team Racing Nitro-Fueled', 2019, 349000, 'Balapan', 21, 22],
    ['ps4_dmc5', 'Devil May Cry 5', 2019, 349000, 'Aksi', 22, 20],
    ['ps4_dq11s', 'Dragon Quest XI S', 2020, 429000, 'RPG', 22, 22],
    ['ps4_stardew', 'Stardew Valley', 2016, 219000, 'Simulasi', 20, 24],
    ['ps4_cyberpunk', 'Cyberpunk 2077 (PS4)', 2020, 449000, 'RPG', 21, 19],
    ['ps4_gowrag', 'God of War Ragnarök (PS4)', 2022, 699000, 'Aksi', 25, 22]
  ]);

  var GAME_PS5 = bangunGame('ps5', [
    ['ps5_spiderman2', 'Marvel\'s Spider-Man 2', 2023, 879000, 'Open World', 28, 26],
    ['ps5_gowrag', 'God of War Ragnarök (PS5)', 2022, 849000, 'Aksi', 28, 25],
    ['ps5_eldenring', 'Elden Ring: Shadow of the Erdtree Ed.', 2022, 829000, 'Aksi RPG', 28, 23],
    ['ps5_wukong', 'Black Myth: Wukong', 2024, 879000, 'Aksi RPG', 28, 25],
    ['ps5_astrobot', 'Astro Bot', 2024, 829000, 'Platformer', 27, 28],
    ['ps5_ff7rebirth', 'Final Fantasy VII Rebirth', 2024, 879000, 'RPG', 28, 26],
    ['ps5_ff16', 'Final Fantasy XVI', 2023, 799000, 'Aksi RPG', 26, 24],
    ['ps5_gt7', 'Gran Turismo 7', 2022, 799000, 'Balapan', 26, 25],
    ['ps5_hfw', 'Horizon Forbidden West', 2022, 749000, 'Open World', 26, 25],
    ['ps5_demonsouls', 'Demon\'s Souls Remake', 2021, 729000, 'Aksi RPG', 25, 21],
    ['ps5_ratchetra', 'Ratchet & Clank: Rift Apart', 2021, 729000, 'Platformer', 25, 26],
    ['ps5_returnal', 'Returnal', 2021, 729000, 'Roguelike', 25, 22],
    ['ps5_miles', 'Spider-Man: Miles Morales', 2021, 599000, 'Open World', 25, 24],
    ['ps5_ghostdc', 'Ghost of Tsushima Director\'s Cut', 2021, 749000, 'Open World', 27, 26],
    ['ps5_tlou1r', 'The Last of Us Part I Remake', 2022, 799000, 'Aksi', 26, 24],
    ['ps5_tlou2r', 'The Last of Us Part II Remastered', 2024, 729000, 'Aksi', 26, 23],
    ['ps5_cyberpunk', 'Cyberpunk 2077: Ultimate Edition', 2023, 769000, 'RPG', 27, 25],
    ['ps5_bg3', 'Baldur\'s Gate 3', 2023, 879000, 'RPG', 29, 27],
    ['ps5_tekken8', 'Tekken 8', 2024, 849000, 'Fighting', 27, 25],
    ['ps5_sf6', 'Street Fighter 6', 2023, 779000, 'Fighting', 26, 24],
    ['ps5_mk1', 'Mortal Kombat 1', 2023, 799000, 'Fighting', 25, 23],
    ['ps5_fc25', 'EA Sports FC 25', 2024, 879000, 'Olahraga', 26, 25],
    ['ps5_nba2k25', 'NBA 2K25', 2024, 849000, 'Olahraga', 25, 24],
    ['ps5_re4r', 'Resident Evil 4 Remake (PS5)', 2023, 749000, 'Aksi Horor', 27, 24],
    ['ps5_sh2r', 'Silent Hill 2 Remake', 2024, 849000, 'Horor', 26, 22],
    ['ps5_alanwake2', 'Alan Wake 2 Deluxe', 2023, 799000, 'Horor', 26, 23],
    ['ps5_stellarblade', 'Stellar Blade', 2024, 879000, 'Aksi', 27, 25],
    ['ps5_helldivers2', 'Helldivers 2', 2024, 579000, 'Co-op Shooter', 26, 26],
    ['ps5_ronin', 'Rise of the Ronin', 2024, 849000, 'Open World', 25, 24],
    ['ps5_dd2', 'Dragon\'s Dogma 2', 2024, 859000, 'RPG', 26, 24],
    ['ps5_mhwilds', 'Monster Hunter Wilds', 2025, 929000, 'Aksi RPG', 29, 27],
    ['ps5_gta6', 'Grand Theft Auto VI (Pre-Release / Launch)', 2026, 1099000, 'Open World', 32, 30],
    ['ps5_yotei', 'Ghost of Yōtei', 2025, 929000, 'Open World', 28, 27],
    ['ps5_ds2', 'Death Stranding 2: On The Beach', 2025, 929000, 'Petualangan', 27, 26],
    ['ps5_acshadows', 'Assassin\'s Creed Shadows', 2025, 899000, 'Open World', 26, 24],
    ['ps5_acmirage', 'Assassin\'s Creed Mirage', 2023, 649000, 'Stealth', 24, 23],
    ['ps5_hogwarts', 'Hogwarts Legacy', 2023, 799000, 'Open World', 26, 26],
    ['ps5_jedisurv', 'Star Wars Jedi: Survivor', 2023, 799000, 'Aksi', 25, 24],
    ['ps5_deadspacer', 'Dead Space Remake', 2023, 749000, 'Horor', 25, 22],
    ['ps5_armoredcore6', 'Armored Core VI: Fires of Rubicon', 2023, 749000, 'Mecha', 26, 23],
    ['ps5_p3reload', 'Persona 3 Reload', 2024, 829000, 'RPG', 27, 26],
    ['ps5_metaphor', 'Metaphor: ReFantazio', 2024, 849000, 'RPG', 28, 26],
    ['ps5_lad_iw', 'Like a Dragon: Infinite Wealth', 2024, 829000, 'RPG', 27, 27],
    ['ps5_codbo6', 'Call of Duty: Black Ops 6', 2024, 929000, 'FPS', 26, 24],
    ['ps5_nfsunbound', 'Need for Speed Unbound', 2022, 699000, 'Balapan', 24, 24],
    ['ps5_f124', 'F1 24', 2024, 849000, 'Balapan', 25, 24],
    ['ps5_diablo4', 'Diablo IV', 2023, 849000, 'Aksi RPG', 26, 24],
    ['ps5_splitfiction', 'Split Fiction', 2025, 699000, 'Co-op', 27, 28],
    ['ps5_kcd2', 'Kingdom Come: Deliverance II', 2025, 879000, 'RPG', 27, 25],
    ['ps5_mgsdelta', 'Metal Gear Solid Delta: Snake Eater', 2025, 899000, 'Stealth', 27, 25]
  ]);

  var GAME_PC = bangunGame('pc', [
    ['pc_valorant', 'VALORANT (Battle Pass & Bundle)', 2020, 145000, 'FPS Kompetitif', 22, 20],
    ['pc_cs2', 'Counter-Strike 2 Prime Status', 2020, 235000, 'FPS Kompetitif', 22, 19],
    ['pc_dota2', 'Dota 2 Compendium Pack', 2020, 150000, 'MOBA', 21, 18],
    ['pc_gtav_rp', 'GTA V PC + FiveM Roleplay Pack', 2020, 299000, 'Open World', 24, 24],
    ['pc_rdr2', 'Red Dead Redemption 2 (Steam)', 2020, 440000, 'Open World', 25, 24],
    ['pc_cyberpunk', 'Cyberpunk 2077 + Phantom Liberty', 2020, 699000, 'RPG', 26, 24],
    ['pc_eldenring', 'Elden Ring (Steam)', 2022, 599000, 'Aksi RPG', 27, 22],
    ['pc_bg3', 'Baldur\'s Gate 3 (Steam)', 2023, 699000, 'RPG', 28, 26],
    ['pc_wukong', 'Black Myth: Wukong (Steam)', 2024, 699000, 'Aksi RPG', 27, 25],
    ['pc_witcher3', 'The Witcher 3 Complete (Steam)', 2020, 189000, 'RPG', 24, 23],
    ['pc_minecraft', 'Minecraft Java & Bedrock Edition', 2020, 395000, 'Sandbox', 22, 25],
    ['pc_stardew', 'Stardew Valley (Steam)', 2020, 115000, 'Simulasi', 21, 25],
    ['pc_sims4', 'The Sims 4 Expansion Bundle', 2020, 459000, 'Simulasi Hidup', 22, 25],
    ['pc_ets2', 'Euro Truck Simulator 2 + Map ID', 2020, 199000, 'Simulasi Truk', 22, 26],
    ['pc_bussid', 'Bus Simulator Indonesia PC Mod Pack', 2020, 125000, 'Simulasi', 21, 24],
    ['pc_fh5', 'Forza Horizon 5', 2021, 699000, 'Balapan', 25, 25],
    ['pc_assetto', 'Assetto Corsa Competizione', 2020, 299000, 'Sim Racing', 23, 22],
    ['pc_cities2', 'Cities: Skylines II', 2023, 549000, 'Strategi Kota', 23, 23],
    ['pc_civ6', 'Sid Meier\'s Civilization VI Anthology', 2020, 349000, 'Strategi', 24, 23],
    ['pc_aoe4', 'Age of Empires IV', 2021, 399000, 'RTS', 23, 22],
    ['pc_fm24', 'Football Manager 2024', 2023, 599000, 'Manajemen', 24, 23],
    ['pc_fc25', 'EA Sports FC 25 (PC)', 2024, 799000, 'Olahraga', 25, 24],
    ['pc_palworld', 'Palworld', 2024, 245000, 'Survival', 24, 25],
    ['pc_lethal', 'Lethal Company', 2023, 91000, 'Co-op Horor', 22, 25],
    ['pc_phasmo', 'Phasmophobia', 2020, 129000, 'Co-op Horor', 22, 22],
    ['pc_rust', 'Rust', 2020, 329000, 'Survival', 23, 19],
    ['pc_valheim', 'Valheim', 2021, 165000, 'Survival', 23, 24],
    ['pc_terraria', 'Terraria', 2020, 90000, 'Sandbox', 21, 24],
    ['pc_hades', 'Hades', 2020, 199000, 'Roguelike', 23, 23],
    ['pc_hades2', 'Hades II', 2024, 245000, 'Roguelike', 24, 24],
    ['pc_hollow', 'Hollow Knight', 2020, 130000, 'Metroidvania', 22, 23],
    ['pc_manor', 'Manor Lords', 2024, 249000, 'Strategi', 24, 24],
    ['pc_helldivers2', 'Helldivers 2 (Steam)', 2024, 579000, 'Co-op Shooter', 25, 25],
    ['pc_pubg', 'PUBG: Battlegrounds Plus', 2020, 185000, 'Battle Royale', 22, 20],
    ['pc_apex', 'Apex Legends Champion Pack', 2020, 299000, 'Battle Royale', 22, 21],
    ['pc_genshin', 'Genshin Impact Blessing & Pack', 2020, 159000, 'Aksi RPG', 23, 24],
    ['pc_hsr', 'Honkai: Star Rail Express Pack', 2023, 159000, 'RPG', 23, 24],
    ['pc_wuwa', 'Wuthering Waves Lunite Pack', 2024, 159000, 'Aksi RPG', 23, 23],
    ['pc_dreadout2', 'DreadOut 2 (Game Horor Indonesia)', 2020, 119000, 'Horor Lokal', 21, 21],
    ['pc_aspace', 'A Space for the Unbound (Game Indonesia)', 2023, 99000, 'Petualangan Lokal', 22, 26],
    ['pc_coralisland', 'Coral Island (Game Indonesia)', 2023, 245000, 'Simulasi Lokal', 23, 26],
    ['pc_coffetalk', 'Coffee Talk (Game Indonesia)', 2020, 89000, 'Visual Novel', 20, 26],
    ['pc_troublemaker', 'Troublemaker (Parakacuk Indonesia)', 2023, 135000, 'Aksi Lokal', 22, 23],
    ['pc_warnet', 'Warnet Life Simulator', 2022, 79000, 'Simulasi Lokal', 21, 24],
    ['pc_factorio', 'Factorio', 2020, 320000, 'Simulasi Pabrik', 23, 23],
    ['pc_rimworld', 'RimWorld', 2020, 285000, 'Simulasi Koloni', 24, 24],
    ['pc_skyrimse', 'Skyrim Special Edition + Mods', 2020, 329000, 'RPG', 24, 24],
    ['pc_mhwilds', 'Monster Hunter Wilds (Steam)', 2025, 869000, 'Aksi RPG', 28, 26],
    ['pc_kcd2', 'Kingdom Come: Deliverance II (Steam)', 2025, 799000, 'RPG', 26, 25],
    ['pc_inZOI', 'inZOI Life Simulation', 2025, 449000, 'Simulasi Hidup', 25, 26]
  ]);

  /* =========================================================================
     WIFI RUMAH MULTI-PROVIDER INDONESIA (Update Harga & Kecepatan Tiap Tahun!)
     + Kegunaan Nyata: Streaming HD, Freelance/Remote, Download Game Tanpa Kuota,
       Proteksi CCTV/Smart Home Anti-Maling, Bonus Rental PS Online, & Keluarga!
     ========================================================================= */
  var WIFI_PROVIDERS = [
    {
      id: 'telkom', nama: 'Telkom Indonesia (IndiHome)', warna: '#dc2626', ikon: '🔴',
      jangkauan: 'Seluruh Indonesia (Kota & Kecamatan)', tahunRilis: 2020,
      ket: 'Jaringan fiber optik terluas di Indonesia dari Telkom / Telkomsel.',
      paket: [
        { id: 'ih_20', nama: 'IndiHome 20 Mbps (JITU)', mbps2020: 20, pasang: 150000, harga2020: 315000, fup: 'FUP 600 GB', trenHarga: -0.025, naikMbpsPerTahun: 3 },
        { id: 'ih_30', nama: 'IndiHome 30 Mbps (1P Internet)', mbps2020: 30, pasang: 150000, harga2020: 345000, fup: 'FUP 900 GB', trenHarga: -0.03, naikMbpsPerTahun: 5 },
        { id: 'ih_50', nama: 'IndiHome 50 Mbps (Internet + TV)', mbps2020: 50, pasang: 150000, harga2020: 445000, fup: 'FUP 1,5 TB', trenHarga: -0.035, naikMbpsPerTahun: 8 },
        { id: 'ih_100', nama: 'IndiHome 100 Mbps (Gamer & Streamer)', mbps2020: 100, pasang: 100000, harga2020: 695000, fup: 'FUP 2,5 TB', trenHarga: -0.045, naikMbpsPerTahun: 15 },
        { id: 'ih_300', nama: 'IndiHome 300 Mbps (Pro Unlimited)', mbps2020: 300, pasang: 0, harga2020: 1290000, fup: 'FUP 5 TB', trenHarga: -0.04, naikMbpsPerTahun: 25 }
      ]
    },
    {
      id: 'biznet', nama: 'Biznet Home', warna: '#2563eb', ikon: '🔵',
      jangkauan: 'Kota Besar & Kabupaten Utama', tahunRilis: 2020,
      ket: 'Koneksi simetris super stabil & ping rendah untuk live streaming & game PC.',
      paket: [
        { id: 'bz_0d', nama: 'Biznet Home Internet 0D', mbps2020: 30, pasang: 250000, harga2020: 250000, fup: 'FUP 1,5 TB', trenHarga: 0.0, naikMbpsPerTahun: 7 },
        { id: 'bz_1d', nama: 'Biznet Home Internet 1D', mbps2020: 85, pasang: 250000, harga2020: 375000, fup: 'FUP 4 TB', trenHarga: 0.0, naikMbpsPerTahun: 18 },
        { id: 'bz_2d', nama: 'Biznet Home Gamers 3D', mbps2020: 150, pasang: 250000, harga2020: 575000, fup: 'FUP 10 TB', trenHarga: -0.01, naikMbpsPerTahun: 25 }
      ]
    },
    {
      id: 'myrepublic', nama: 'MyRepublic', warna: '#7c3aed', ikon: '🟣',
      jangkauan: 'Area Perkotaan & Perumahan', tahunRilis: 2020,
      ket: 'Full Unlimited tanpa FUP, favorit gamer kompetitif & kreator konten.',
      paket: [
        { id: 'mr_jet', nama: 'MyRepublic Value / Jet', mbps2020: 30, pasang: 100000, harga2020: 279000, fup: 'Unlimited Tanpa FUP', trenHarga: -0.015, naikMbpsPerTahun: 4 },
        { id: 'mr_fast', nama: 'MyRepublic Fast / Nova', mbps2020: 50, pasang: 100000, harga2020: 369000, fup: 'Unlimited Tanpa FUP', trenHarga: -0.02, naikMbpsPerTahun: 10 },
        { id: 'mr_gamer', nama: 'MyRepublic MyGamer', mbps2020: 150, pasang: 0, harga2020: 599000, fup: 'Unlimited + IP Publik', trenHarga: -0.025, naikMbpsPerTahun: 20 }
      ]
    },
    {
      id: 'iconnet', nama: 'ICONNET (PLN Icon Plus)', warna: '#0284c7', ikon: '⚡',
      jangkauan: 'Jaringan Tiang PLN (Kota & Pinggiran)', tahunRilis: 2021,
      ket: 'Internet fiber milik PLN dengan tarif paling ekonomis & tanpa FUP.',
      paket: [
        { id: 'ic_20', nama: 'ICONNET 20 Mbps', mbps2020: 20, pasang: 250000, harga2020: 215000, fup: 'Unlimited Tanpa FUP', trenHarga: 0.01, naikMbpsPerTahun: 3 },
        { id: 'ic_35', nama: 'ICONNET 35 Mbps', mbps2020: 35, pasang: 250000, harga2020: 265000, fup: 'Unlimited Tanpa FUP', trenHarga: 0.01, naikMbpsPerTahun: 4 },
        { id: 'ic_50', nama: 'ICONNET 50 Mbps', mbps2020: 50, pasang: 200000, harga2020: 339000, fup: 'Unlimited Tanpa FUP', trenHarga: 0.005, naikMbpsPerTahun: 8 },
        { id: 'ic_100', nama: 'ICONNET 100 Mbps', mbps2020: 100, pasang: 150000, harga2020: 479000, fup: 'Unlimited Tanpa FUP', trenHarga: -0.01, naikMbpsPerTahun: 10 }
      ]
    },
    {
      id: 'firstmedia', nama: 'First Media / XL Satu Fiber', warna: '#0d9488', ikon: '🟢',
      jangkauan: 'Perkotaan & Apartemen', tahunRilis: 2020,
      ket: 'Bundling TV kabel + kuota HP keluarga (XL Satu).',
      paket: [
        { id: 'fm_stream', nama: 'Stream Value 50 Mbps', mbps2020: 50, pasang: 150000, harga2020: 325000, fup: 'Unlimited + Bonus Kuota HP', trenHarga: -0.02, naikMbpsPerTahun: 6 },
        { id: 'fm_joy', nama: 'Joy Pro 100 Mbps + TV', mbps2020: 100, pasang: 100000, harga2020: 485000, fup: 'Unlimited + 90 Channel TV', trenHarga: -0.025, naikMbpsPerTahun: 12 },
        { id: 'fm_star', nama: 'Star 250 Mbps VIP', mbps2020: 250, pasang: 0, harga2020: 875000, fup: 'Unlimited + 4K TV Box', trenHarga: -0.03, naikMbpsPerTahun: 20 }
      ]
    },
    {
      id: 'oxygen', nama: 'Oxygen.id Home', warna: '#059669', ikon: '🫧',
      jangkauan: 'Kompleks & Kota Besar', tahunRilis: 2020,
      ket: 'Fiber optik simetris 1:1 harga terjangkau untuk kerja remote.',
      paket: [
        { id: 'ox_30', nama: 'Oxygen Stream 30 Mbps', mbps2020: 30, pasang: 150000, harga2020: 268000, fup: 'Unlimited Tanpa FUP', trenHarga: -0.01, naikMbpsPerTahun: 5 },
        { id: 'ox_75', nama: 'Oxygen Stream 75 Mbps', mbps2020: 75, pasang: 100000, harga2020: 388000, fup: 'Unlimited Tanpa FUP', trenHarga: -0.015, naikMbpsPerTahun: 10 },
        { id: 'ox_150', nama: 'Oxygen Squad 150 Mbps', mbps2020: 150, pasang: 0, harga2020: 558000, fup: 'Unlimited Tanpa FUP', trenHarga: -0.02, naikMbpsPerTahun: 15 }
      ]
    },
    {
      id: 'starlink', nama: 'Starlink Indonesia (Satelit LEO)', warna: '#0f172a', ikon: '🛰️',
      jangkauan: 'Seluruh Indonesia hingga Pelosok Desa', tahunRilis: 2024,
      ket: 'Internet satelit kecepatan tinggi bahkan di desa/pedalaman tanpa fiber.',
      paket: [
        { id: 'sl_res', nama: 'Starlink Residensial (150–250 Mbps)', mbps2020: 180, pasang: 4600000, harga2020: 750000, fup: 'Unlimited Satelit LEO', trenHarga: -0.02, naikMbpsPerTahun: 20 },
        { id: 'sl_roam', nama: 'Starlink Jelajah / Roam (Mobile)', mbps2020: 150, pasang: 5900000, harga2020: 990000, fup: 'Bisa dibawa ke luar kota', trenHarga: -0.01, naikMbpsPerTahun: 15 }
      ]
    }
  ];

  /* Hitung harga & kecepatan paket WiFi secara dinamis sesuai tahun berjalan (2020 -> 2026+) */
  function infoPaketWifi(provId, paketId, tahun) {
    var thn = Math.max(2020, +(tahun || 2020));
    var pv = WIFI_PROVIDERS.filter(function (p) { return p.id === provId; })[0];
    if (!pv) return null;
    var pk = pv.paket.filter(function (x) { return x.id === paketId; })[0];
    if (!pk) return null;
    var selisih = Math.max(0, thn - Math.max(2020, pv.tahunRilis || 2020));
    var mbps = Math.round(pk.mbps2020 + selisih * (pk.naikMbpsPerTahun || 0));
    /* Harga paket beradaptasi tiap tahun (kompetisi ISP & inflasi PPN 11%-12%) */
    var mult = Math.max(0.76, Math.min(1.18, Math.pow(1 + (pk.trenHarga || 0), selisih) * (thn >= 2022 ? 1.01 : 1)));
    var hargaBulan = Math.round((pk.harga2020 * mult) / 5000) * 5000;
    var pasang = thn >= 2023 && pk.pasang <= 250000 ? Math.max(0, pk.pasang - 50000) : pk.pasang;
    /* Kegunaan nyata WiFi Rumah dihitung dari kecepatan Mbps */
    var tier = mbps >= 150 ? 4 : mbps >= 80 ? 3 : mbps >= 40 ? 2 : 1;
    var bonusStream = [0.18, 0.30, 0.45, 0.65][tier - 1];
    var bonusFreelance = [0.10, 0.18, 0.26, 0.35][tier - 1];
    var bonusRental = [0.08, 0.14, 0.20, 0.28][tier - 1];
    return {
      provId: pv.id, provNama: pv.nama, provIkon: pv.ikon, provWarna: pv.warna,
      paketId: pk.id, nama: pk.nama.replace(/\d+\s*Mbps/i, mbps + ' Mbps'),
      mbps: mbps, fup: pk.fup, pasang: pasang, hargaBulan: hargaBulan, tahun: thn,
      bonusStream: bonusStream, bonusFreelance: bonusFreelance, bonusRental: bonusRental,
      antiMalingCctv: true, hematKuotaRumah: true,
      ringkasanManfaat: 'Live/Konten +' + Math.round(bonusStream * 100) + '% · Freelance +' + Math.round(bonusFreelance * 100) + '% · Rental PS +' + Math.round(bonusRental * 100) + '% · Download game PC/PS bebas kuota · CCTV 24 jam aktif'
    };
  }

  /* Gabungkan seluruh 300 judul game ke KK_NYATA.daftarGame saat dimuat */
  var SEMUA_300_GAME = GAME_PS1.concat(GAME_PS2, GAME_PS3, GAME_PS4, GAME_PS5, GAME_PC);
  if (g.KK_NYATA) {
    g.KK_NYATA.daftarGame = SEMUA_300_GAME;
    g.KK_NYATA.gameKonsol = SEMUA_300_GAME;
    g.KK_NYATA.wifiProviders = WIFI_PROVIDERS;
  }

  g.KK_GAME_WIFI = {
    SEMUA_GAME: SEMUA_300_GAME,
    WIFI_PROVIDERS: WIFI_PROVIDERS,
    infoPaketWifi: infoPaketWifi
  };
})(window);
