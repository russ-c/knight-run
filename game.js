const levels = [
  { map:["#################","#               #","#   ###   ###   #","#               #","# ### ##### ### #","#               #","#   ###   ###   #","#               #","# ### ##### ### #","#               #","#   ###   ###   #","#               #","#################"], start:[1,1], exit:[11,15], monsters:[[5,8]], coins:[[1,5],[3,3],[5,12],[7,8],[9,4],[11,12]] },
  { map:["#################","#       #       #","# ### # # ### # #","# #   #   #   # #","# # ##### # # # #","#       #   #   #","### ### ### ### #","#   #     #     #","# # # ### # ### #","# #   #   #     #","# ### # ##### # #","#               #","#################"], start:[1,1], exit:[11,15], monsters:[[1,13],[7,9]], coins:[[1,3],[1,11],[3,8],[5,14],[7,5],[11,11]] },
  { map:["#################","#   #       #   #","# # # ### # # # #","# #   #   #   # #","# ### # ##### # #","#     #   #     #","##### ### # #####","#     #   #     #","# # ##### ### # #","# #   #     # # #","# ### # ### # # #","#       #       #","#################"], start:[1,1], exit:[11,15], monsters:[[1,9],[5,13],[9,7]], coins:[[1,7],[3,3],[5,9],[7,13],[9,11],[11,5]] },
  { map:["#################","#               #","# ### ### ### # #","# #   #   #   # #","# # # # # # # # #","#   #   #   #   #","### ### ### ### #","#   #   #   #   #","# # # # # # # # #","# #   #   #   # #","# ### ### ### # #","#               #","#################"], start:[1,1], exit:[11,15], monsters:[[1,11],[5,7],[7,13],[9,13]], coins:[[1,5],[3,7],[5,13],[7,3],[9,9],[11,13]] },
  { map:["#################","#               #","# ### ### ### # #","# #   #   #   # #","# # # # # # # # #","#   #   #   #   #","### ### ### ### #","#   #   #   #   #","# # # # # # # # #","# #   #   #   # #","# ### ### ### # #","#               #","#################"], start:[1,1], exit:[11,15], monsters:[[1,11],[3,5],[5,11],[7,5],[9,9]], coins:[[1,3],[1,13],[3,8],[5,5],[5,13],[7,9],[9,3],[9,13],[11,8]] },
  { map:["#################","#   #       #   #","# # # ### # # # #","# #   #   #   # #","# ### # ##### # #","#     #   #     #","##### ### # #####","#     #   #     #","# # ##### ### # #","# #   #     # # #","# ### # ### # # #","#       #       #","#################"], start:[1,1], exit:[11,15], monsters:[[1,3],[1,9],[3,3],[5,9],[7,13],[9,11]], coins:[[1,7],[1,13],[3,8],[5,3],[5,13],[7,3],[9,3],[11,5],[11,11]] },
  { map:["#################","#               #","# # ### ### ### #","# #   #   #   # #","# # # # # # # # #","#   #   #   #   #","# ### ### ### ###","#   #   #   #   #","# # # # # # # # #","# #   #   #   # #","# # ### ### ### #","#               #","#################"], start:[1,1], exit:[11,15], monsters:[[1,5],[1,13],[3,3],[3,11],[5,7],[7,3],[7,11]], coins:[[1,3],[1,9],[3,7],[5,3],[5,13],[7,7],[9,5],[9,13],[11,7],[11,13]] },
  { map:["#################","#       #       #","# ### # # ### # #","# #   #   #   # #","# # ##### # # # #","#       #   #   #","### ### ### ### #","#   #     #     #","# # # ### # ### #","# #   #   #     #","# ### # ##### # #","#               #","#################"], start:[1,1], exit:[11,15], monsters:[[1,3],[1,11],[3,8],[5,5],[5,13],[7,5],[7,13],[9,3]], coins:[[1,5],[1,13],[3,3],[3,12],[5,3],[7,9],[9,11],[11,3],[11,9],[11,13]] },
  { map:["#################","#               #","# ### ### ### # #","# #   #   #   # #","# # # # # # # # #","#   #   #   #   #","### ### ### ### #","#   #   #   #   #","# # # # # # # # #","# #   #   #   # #","# ### ### ### # #","#               #","#################"], start:[1,1], exit:[11,15], monsters:[[1,3],[1,7],[1,13],[3,5],[3,11],[5,3],[5,9],[7,7],[9,13]], coins:[[1,5],[1,11],[3,3],[3,8],[5,13],[7,3],[7,13],[9,5],[9,9],[11,3],[11,8],[11,13]] },
  { map:["#################","#   #       #   #","# # # ### # # # #","# #   #   #   # #","# ### # ##### # #","#     #   #     #","##### ### # #####","#     #   #     #","# # ##### ### # #","# #   #     # # #","# ### # ### # # #","#       #       #","#################"], start:[1,1], exit:[11,15], monsters:[[1,3],[1,9],[1,13],[3,3],[3,8],[5,3],[5,9],[7,3],[7,13],[9,11]], coins:[[1,7],[3,5],[3,13],[5,5],[5,13],[7,5],[7,9],[9,3],[9,7],[11,3],[11,9],[11,13]] }
];

const maze = document.querySelector('#maze');
const levelEl = document.querySelector('#level');
const livesEl = document.querySelector('#lives');
const coinsEl = document.querySelector('#coins');
const statusEl = document.querySelector('#status');
const overlay = document.querySelector('#overlay');
const overlayTitle = document.querySelector('#overlay-title');
const overlayMessage = document.querySelector('#overlay-message');
const startButton = document.querySelector('#start');
const knightColour = document.querySelector('#knight-colour');
const soundToggle = document.querySelector('#sound-toggle');
let currentLevel = 0, lives = 5, player, monsters = [], coins = [], playing = false, timer, invulnerable = false, invulnerabilityTimer, pendingNextLevel = false;
let audioContext, musicTimer, soundEnabled = true, musicStep = 0;

const knightColours = {
  emerald: ['#bbf36d', '#bbf36d99'],
  azure: ['#77c8ff', '#77c8ff99'],
  gold: ['#ffd966', '#ffd96699'],
  crimson: ['#ff8c8b', '#ff8c8b99'],
  violet: ['#c5a6ff', '#c5a6ff99']
};
function setKnightColour(colour) {
  const [main, glow] = knightColours[colour];
  document.documentElement.style.setProperty('--knight-colour', main);
  document.documentElement.style.setProperty('--knight-glow', glow);
}
function initialiseAudio() {
  if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
  if (audioContext.state === 'suspended') audioContext.resume();
}
function playTone(frequency, duration, type = 'sine', volume = .035, endFrequency = frequency) {
  if (!soundEnabled || !audioContext) return;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const now = audioContext.currentTime;
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, now);
  oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, endFrequency), now + duration);
  gain.gain.setValueAtTime(.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + .025);
  gain.gain.exponentialRampToValueAtTime(.001, now + duration);
  oscillator.connect(gain).connect(audioContext.destination);
  oscillator.start(now); oscillator.stop(now + duration + .03);
}
function playEffect(effect) {
  if (effect === 'coin') { playTone(720, .12, 'triangle', .055, 1100); }
  if (effect === 'hit') { playTone(220, .32, 'sawtooth', .05, 75); }
  if (effect === 'clear') { playTone(523, .13, 'square', .035, 660); setTimeout(() => playTone(784, .2, 'square', .04, 1047), 130); }
  if (effect === 'win') { playTone(523, .16, 'triangle', .045, 659); setTimeout(() => playTone(659, .16, 'triangle', .045, 784), 160); setTimeout(() => playTone(1047, .3, 'triangle', .055), 320); }
}
function startMusic() {
  if (!soundEnabled || !audioContext || musicTimer) return;
  const melody = [220, 277.18, 329.63, 277.18, 246.94, 293.66, 369.99, 293.66, 196, 246.94, 293.66, 246.94];
  const playNote = () => { playTone(melody[musicStep++ % melody.length], .38, 'triangle', .018); };
  playNote(); musicTimer = setInterval(playNote, 450);
}
function stopMusic() { clearInterval(musicTimer); musicTimer = undefined; }

function keyAt(pos) { return `${pos[0]},${pos[1]}`; }
function same(a,b) { return a[0] === b[0] && a[1] === b[1]; }
function tile(pos) { return maze.children[pos[0] * 17 + pos[1]]; }
function passable(pos) { const map = levels[currentLevel].map; return pos[0] > 0 && pos[0] < map.length - 1 && pos[1] > 0 && pos[1] < map[0].length - 1 && map[pos[0]][pos[1]] !== '#'; }
function monsterMoveDelay() { return Math.max(360, 520 - currentLevel * 18); }

function render() {
  clearTimeout(invulnerabilityTimer); invulnerable = false;
  const level = levels[currentLevel];
  maze.innerHTML = '';
  level.map.forEach((row,r) => [...row].forEach((char,c) => {
    const cell = document.createElement('div'); cell.className = `cell ${char === '#' ? 'wall' : ''}`;
    maze.append(cell);
  }));
  player = [...level.start]; monsters = level.monsters.map((p,i) => ({ pos:[...p], direction:i % 2 ? [0,-1] : [1,0] })); coins = level.coins.map(p => [...p]);
  tile(level.exit).innerHTML = '<span class="exit" title="Exit"></span>';
  drawCoins(); drawActors(); levelEl.textContent = currentLevel + 1; livesEl.textContent = '♥ '.repeat(lives).trim() || '—'; updateCoins();
  statusEl.textContent = 'FIND THE EXIT';
}
function drawCoins() { maze.querySelectorAll('.coin').forEach(el => el.remove()); coins.forEach(pos => { const coin = document.createElement('span'); coin.className = 'coin'; coin.textContent = '●'; coin.setAttribute('aria-label', 'coin'); tile(pos).append(coin); }); }
function updateCoins() { coinsEl.textContent = `${levels[currentLevel].coins.length - coins.length} / ${levels[currentLevel].coins.length}`; }
function collectCoin() { const index = coins.findIndex(coin => same(coin, player)); if (index === -1) return; coins.splice(index, 1); drawCoins(); updateCoins(); playEffect('coin'); }
function drawActors() {
  maze.querySelectorAll('.player,.monster').forEach(el => el.remove());
  const hero = document.createElement('span');
  hero.className = `player${invulnerable ? ' invulnerable' : ''}`;
  hero.setAttribute('aria-label', invulnerable ? 'armored knight, invulnerable' : 'armored knight');
  hero.innerHTML = `<svg class="knight-icon" viewBox="0 0 32 32" aria-hidden="true">
    <path class="blade" d="m24.4 3 2.3 2.3-8.5 8.5-2.3-2.3z"/>
    <path class="hilt" d="m17.3 10.3 4.4 4.4-1.5 1.5-4.4-4.4zM14.8 14.8l3 3-1.5 1.5-3-3z"/>
    <path class="armor" d="M8 14.2v-3.1l2.2-3.6h7.4l2.4 3.2v4.1l-2.1 1.6v2.1l4.2 2.8v6.2H5.5v-6.2l4.1-2.8v-2.1z"/>
    <path class="visor" d="M9.8 11.5h8.4v2.2H9.8z"/>
    <path class="crest" d="M10.6 7.5 12.3 4h3.8l1.5 3.5z"/>
    <path class="shine" d="M11 18.2h2v6.1h-2z"/>
  </svg>`;
  tile(player).append(hero);
  monsters.forEach((monster) => { const sentry = document.createElement('span'); sentry.className = 'monster'; sentry.textContent = '◆'; sentry.setAttribute('aria-label','monster'); tile(monster.pos).append(sentry); });
}
function hitTest() { return monsters.some(m => same(m.pos,player)); }
function loseLife() {
  if (invulnerable) return;
  playEffect('hit');
  lives--; livesEl.textContent = '♥ '.repeat(lives).trim() || '—';
  if (lives <= 0) { endGame('Run over', 'The sentries caught you. Try the maze again from level 1.', 'Try again'); return; }
  invulnerable = true;
  statusEl.textContent = 'INVULNERABLE — 3 SECONDS';
  drawActors();
  clearTimeout(invulnerabilityTimer);
  invulnerabilityTimer = setTimeout(() => {
    invulnerable = false;
    if (playing) { statusEl.textContent = 'FIND THE EXIT'; drawActors(); }
  }, 3000);
}
function advance() {
  if (currentLevel === levels.length - 1) { playEffect('win'); endGame('You escaped!', 'All ten mazes cleared. A very clean run, knight.', 'Play again'); return; }
  playEffect('clear');
  playing = false; clearInterval(timer); clearTimeout(invulnerabilityTimer); invulnerable = false; drawActors();
  pendingNextLevel = true;
  statusEl.textContent = 'LEVEL COMPLETE';
  overlayTitle.textContent = 'Level completed';
  overlayMessage.textContent = `Maze ${currentLevel + 1} is clear. Ready for level ${currentLevel + 2}?`;
  startButton.innerHTML = 'Go <span>→</span>';
  overlay.classList.add('visible');
}
function endGame(title, message, button) { playing = false; pendingNextLevel = false; clearInterval(timer); clearTimeout(invulnerabilityTimer); stopMusic(); invulnerable = false; overlayTitle.textContent = title; overlayMessage.textContent = message; startButton.textContent = button; overlay.classList.add('visible'); }
function movePlayer(delta) {
  if (!playing) return; const target = [player[0] + delta[0], player[1] + delta[1]]; if (!passable(target)) return;
  player = target; collectCoin(); drawActors();
  if (hitTest()) loseLife(); else if (same(player, levels[currentLevel].exit)) advance();
}
function moveMonsters() {
  if (!playing) return;
  const options = [[-1,0],[1,0],[0,-1],[0,1]];
  monsters.forEach(monster => {
    const straight = [monster.pos[0] + monster.direction[0], monster.pos[1] + monster.direction[1]];
    if (!passable(straight) || Math.random() < .32) {
      const candidates = options.filter(d => passable([monster.pos[0]+d[0], monster.pos[1]+d[1]]));
      monster.direction = candidates[Math.floor(Math.random() * candidates.length)];
    }
    monster.pos = [monster.pos[0] + monster.direction[0], monster.pos[1] + monster.direction[1]];
  });
  drawActors(); if (hitTest() && !invulnerable) loseLife();
}
document.addEventListener('keydown', e => { const directions = {ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}; if (directions[e.key]) { e.preventDefault(); movePlayer(directions[e.key]); } });
knightColour.addEventListener('change', () => setKnightColour(knightColour.value));
soundToggle.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  soundToggle.textContent = `Sound: ${soundEnabled ? 'On' : 'Off'}`;
  soundToggle.setAttribute('aria-pressed', String(soundEnabled));
  if (soundEnabled) { initialiseAudio(); startMusic(); } else stopMusic();
});
startButton.addEventListener('click', () => {
  if (pendingNextLevel) { currentLevel++; pendingNextLevel = false; }
  else { currentLevel = 0; lives = 5; }
  initialiseAudio(); startMusic();
  overlay.classList.remove('visible'); render(); playing = true; clearInterval(timer); timer = setInterval(moveMonsters, monsterMoveDelay());
});
document.querySelector('#restart').addEventListener('click', () => { if (!playing) return; render(); });
setKnightColour(knightColour.value);
render();
