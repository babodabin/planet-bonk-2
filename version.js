// Planet Bonk 2 — 버전은 이 한 줄만 바꾸면 화면 표시 · 오프라인 캐시 이름 · 업데이트 기록이 모두 따라감
var APP_VERSION = '1.1';

// 업데이트 기록 (위가 최신): [날짜, 버전, 바뀐 것]
var APP_LOG = [
  ['2026-11-29', '1.1', 'MY SPACE planets now arrive when your total score (all games added up) reaches each goal. MY SPACE shows the next planet and how close you are.'],
  ['2026-11-29', '1.0', 'Planet Bonk 2: gravity pulls UP. Planets float up and pile against the top, light ones rise faster. New planets push in from the top. The game ends when the pile stays past the dashed line.']
];
if (typeof self !== 'undefined') { self.APP_VERSION = APP_VERSION; self.APP_LOG = APP_LOG; }
