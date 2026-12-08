// Planet Bonk 2 — 버전은 이 한 줄만 바꾸면 화면 표시 · 오프라인 캐시 이름 · 업데이트 기록이 모두 따라감
var APP_VERSION = '1.19';

// 업데이트 기록 (위가 최신): [날짜, 버전, 바뀐 것]
var APP_LOG = [
  ['2026-12-08', '1.19', 'A planet that falls out the bottom no longer ends the game: it comes back in at the top. Ship upgrades give fewer bonus points per bonk (Probe +1, Shuttle +2, Saucer +3). Messages at the top now wait their turn instead of covering each other. Trophies you win in MY SPACE pop up as soon as you are back on the menu, and finished trophies move to the bottom of the list.'],
  ['2026-12-08', '1.18', 'Later levels are longer: from LEVEL 7 each level needs more shrinks, so reaching the Sun at LEVEL 13 takes longer and feels special again.'],
  ['2026-12-08', '1.17', 'Fixed: when many planets joined MY SPACE in one game, their names ran off the sides of the GAME OVER screen. They now wrap onto more lines.'],
  ['2026-12-08', '1.16', 'Much less space junk: at most 3 pieces (one more every 3 levels, from LEVEL 3), and every piece breaks in 2 hits. New TROPHIES on the menu: 14 goals that give Stardust. Two very rare stars, the Crab Nebula and Alpha Centauri A & B, can be found on any ship trip. HOW TO PLAY is shorter.'],
  ['2026-12-07', '1.15', 'The Sun beats a black hole in one go: when the Sun covers its middle, the black hole is gone. Black holes cannot pull the Sun.'],
  ['2026-12-07', '1.14', 'The Sun is so hot that it burns up any space junk or asteroid it touches.'],
  ['2026-12-07', '1.13', 'Big planets (Saturn, Jupiter and the Sun) now break space junk when they float into it, so a small piece of junk can no longer hold the Sun below the line.'],
  ['2026-12-07', '1.12', 'The dashed line is a little higher again, and SCORE moved up so the line stays below it. Space junk is back where it was. A planet stuck on space junk below the line now blinks orange for about 6 seconds instead of ending the game at once: break the junk to set it free.'],
  ['2026-12-07', '1.11', 'Fixed: space junk could appear below the dashed line, so a planet stuck under it ended the game even when the pile was far away. Junk now stays above the line.'],
  ['2026-12-07', '1.10', 'The dashed line is lower now (below SCORE), so the pile can grow longer before the game ends.'],
  ['2026-12-07', '1.9', 'Visiting planets no longer come at two levels in a row: after a visit, the next 3 levels have none.'],
  ['2026-12-07', '1.8', 'Black holes now throw planets sideways, and 3 hits in the middle make them vanish. Visiting planets wait in NEXT so you shoot them yourself. Big planets come less often in later levels; small planets go back up fast, big ones slowly. New SETTINGS switch: Explain new planets. The PLANET GUIDE now shows spacecraft, dwarf planets and TRAPPIST-1. New dwarf planet Ceres, found with the telescope (each level finds the next one).'],
  ['2026-12-07', '1.7', 'Three VERY RARE spacecraft (Mir, Skylab, Oumuamua) now pass by once in a long while, glowing gold. Halley’s Comet is rarer too. Collect all 10 planets to open the OTHER STARS page, then send your ship (LV 9) to TRAPPIST-1: each trip finds one of its seven planets.'],
  ['2026-12-07', '1.6', 'MY SPACE shows only the pages you have opened. New HANGAR page: your ship and the spacecraft you have met. Trips go to 8 places: farther ones need a higher ship LV, and upgrading makes every trip faster.'],
  ['2026-12-07', '1.5', 'Stardust sparkles now float on the field: hit them with a moving planet to collect them before they fade. Breaking space junk and asteroids drops sparkles too.'],
  ['2026-12-04', '1.4', 'Your first game starts right away with the short demo (HOW TO PLAY is in SETTINGS). HOW TO PLAY is shorter and up to date.'],
  ['2026-12-04', '1.3', 'Now called Planet Bonk. A short demo before your first game shows how to bonk. Your first bonk is shown big. After a game, SEE MY SPACE takes you to the planets you just got.'],
  ['2026-12-04', '1.2', 'Planets join MY SPACE when you bonk two of them in a game. Big planets sometimes visit early in pairs with a gold ring, floating up from below: bump them together to keep them. The planet guide now shows every planet.'],
  ['2026-11-29', '1.1', 'MY SPACE planets now arrive when your total score (all games added up) reaches each goal. MY SPACE shows the next planet and how close you are.'],
  ['2026-11-29', '1.0', 'Planet Bonk 2: gravity pulls UP. Planets float up and pile against the top, light ones rise faster. New planets push in from the top. The game ends when the pile stays past the dashed line.']
];
if (typeof self !== 'undefined') { self.APP_VERSION = APP_VERSION; self.APP_LOG = APP_LOG; }
