// Drawing only, in the DOM: the game's state in, the page out. Three screens
// (title, play, end) share one header; the play screen shows the clue, the six
// fragment tiles, the forge and hint buttons, the timer, and the feedback.
import { LIVES, ROUND_SECONDS } from './config.js';
import { PHASE_END, PHASE_FEEDBACK, PHASE_PLAY, PHASE_TITLE, currentRound, timeShare } from './game.js';

const HEART_FULL = '♥';
const HEART_EMPTY = '♡';

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

function hearts(lives) {
  let out = '';
  for (let i = 0; i < LIVES; i += 1) out += i < lives ? HEART_FULL : HEART_EMPTY;
  return out;
}

export function createRenderer(root) {
  const hud = root.querySelector('#hud');
  const timer = root.querySelector('#timer');
  const timerFill = root.querySelector('#timer-fill');
  const screenTitle = root.querySelector('#screen-title');
  const screenPlay = root.querySelector('#screen-play');
  const screenEnd = root.querySelector('#screen-end');
  const bestTitle = root.querySelector('#best-title');
  const roundLabel = root.querySelector('#round-label');
  const scoreLabel = root.querySelector('#score-label');
  const livesLabel = root.querySelector('#lives-label');
  const streakLabel = root.querySelector('#streak-label');
  const clueText = root.querySelector('#clue-text');
  const tilesBox = root.querySelector('#tiles');
  const forgeButton = root.querySelector('#forge-button');
  const hintButton = root.querySelector('#hint-button');
  const clearButton = root.querySelector('#clear-button');
  const feedback = root.querySelector('#feedback');
  const forgedList = root.querySelector('#forged-list');
  const endTitle = root.querySelector('#end-title');
  const endStats = root.querySelector('#end-stats');
  const endBest = root.querySelector('#end-best');
  const status = root.querySelector('#status');

  let lastScreen = '';
  let lastRound = -1;

  function drawTiles(game) {
    tilesBox.textContent = '';
    game.tiles.forEach((tile, index) => {
      const button = el('button', 'tile', tile);
      button.type = 'button';
      button.dataset.index = String(index);
      if (game.picks.includes(index)) button.classList.add('picked');
      if (game.hintTile === index) button.classList.add('hinted');
      button.setAttribute('aria-pressed', game.picks.includes(index) ? 'true' : 'false');
      tilesBox.appendChild(button);
    });
  }

  function drawFeedback(game) {
    if (game.feedback === null) {
      feedback.textContent = '';
      feedback.className = 'feedback';
      return;
    }
    feedback.textContent = game.feedback.text;
    feedback.className = `feedback show ${game.feedback.kind}`;
  }

  function drawEnd(game, best) {
    endTitle.textContent = game.won
      ? 'You forged them all!'
      : 'Out of lives — the forge goes cold.';
    endStats.textContent = '';
    const rows = [
      ['Score', String(game.score)],
      ['Words forged', `${game.correct} of 10`],
      ['Best streak', String(game.bestStreak)],
      ['Guesses', `${game.correct + game.wrong} (${game.correct} right, ${game.wrong} wrong)`],
    ];
    for (const [label, value] of rows) {
      const row = el('div', 'stat-row');
      row.appendChild(el('span', 'stat-label', label));
      row.appendChild(el('span', 'stat-value', value));
      endStats.appendChild(row);
    }
    if (game.forged.length > 0) {
      const forged = el('p', 'forged-end', `Forged: ${game.forged.join(' · ')}`);
      endStats.appendChild(forged);
    }
    endBest.textContent = best > 0 ? `Best score: ${best}` : '';
  }

  /** Paint the whole page from the game state. Cheap enough to call on every change. */
  function draw(game, best) {
    const screen = game.phase === PHASE_TITLE
      ? 'title'
      : game.phase === PHASE_END ? 'end' : 'play';
    if (screen !== lastScreen) {
      screenTitle.hidden = screen !== 'title';
      screenPlay.hidden = screen !== 'play';
      screenEnd.hidden = screen !== 'end';
      hud.hidden = screen !== 'play';
      timer.hidden = screen !== 'play';
      lastScreen = screen;
    }
    if (screen === 'title') {
      bestTitle.textContent = best > 0 ? `Best score: ${best}` : 'No score yet — forge your first word!';
      status.textContent = 'WordForge. Press Space or click Start to play.';
      return;
    }
    if (screen === 'end') {
      drawEnd(game, best);
      status.textContent = `Game over. Score ${game.score}. Best ${best}.`;
      return;
    }
    const round = currentRound(game);
    roundLabel.textContent = `Round ${game.roundIndex + 1} of 10`;
    scoreLabel.textContent = `Score ${game.score}`;
    livesLabel.textContent = hearts(game.lives);
    livesLabel.classList.toggle('low', game.lives === 1);
    streakLabel.textContent = game.streak > 1 ? `Streak ×${game.streak}` : '';
    clueText.textContent = round.clue;
    if (game.roundIndex !== lastRound) {
      drawTiles(game);
      lastRound = game.roundIndex;
    } else {
      // Refresh picked/hinted marks without rebuilding the buttons.
      for (const button of tilesBox.children) {
        const index = Number(button.dataset.index);
        button.classList.toggle('picked', game.picks.includes(index));
        button.classList.toggle('hinted', game.hintTile === index);
      }
    }
    forgeButton.disabled = game.picks.length !== 2 || game.phase !== PHASE_PLAY;
    hintButton.disabled = game.hintUsed || game.phase !== PHASE_PLAY;
    clearButton.disabled = game.picks.length === 0 || game.phase !== PHASE_PLAY;
    drawFeedback(game);
    forgedList.textContent = game.forged.length > 0
      ? `Forged: ${game.forged.join(' · ')}`
      : 'Forged: —';
    status.textContent = game.feedback !== null
      ? game.feedback.text
      : `Round ${game.roundIndex + 1}. ${round.clue}`;
  }

  /** The timer bar alone, called every animation frame while playing. */
  function drawTimer(game) {
    const share = timeShare(game);
    timerFill.style.width = `${(share * 100).toFixed(1)}%`;
    timerFill.classList.toggle('low', share < 0.3);
    timerFill.parentElement.setAttribute('aria-valuenow', String(Math.ceil(game.timeLeft)));
  }

  return { draw, drawTimer, forgeButton, hintButton, clearButton, tilesBox };
}

export { ROUND_SECONDS };
