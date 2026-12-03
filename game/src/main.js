// Boot and the one loop: input is read every frame, the clock advances while
// playing, and the renderer paints what is there. The game moves between four
// phases: title, play, feedback (a short pause after a correct forge or a
// timeout) and end.
//
// ?seed=N fixes the round draw and tile order. ?shot=start|play|end (with
// &seed=N) stages that scene instead of running the loop, paints it twice and
// sets window.__shotReady for a screenshot.
import { BEST_KEY } from './config.js';
import { createAudio } from './audio.js';
import { PHASE_END, PHASE_PLAY, PHASE_TITLE, createGame, clearPicks, forge, pickTile, startGame, tick, useHint } from './game.js';
import { ACTION_CLEAR, ACTION_CONFIRM, ACTION_FORGE, ACTION_HINT, createInput } from './input.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const root = document.getElementById('app');
const renderer = createRenderer(root);
const input = createInput(root, renderer);
const audio = createAudio();
const muteButton = root.querySelector('#mute-button');
muteButton.addEventListener('click', () => {
  const muted = audio.toggleMute();
  muteButton.textContent = muted ? '🔇 Sound off' : '🔊 Sound on';
  muteButton.setAttribute('aria-pressed', muted ? 'true' : 'false');
});

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const game = stageShot(name, seed);
  const best = name === 'end' ? Math.max(readBest(), game.score) : readBest();
  let painted = 0;
  function paint() {
    renderer.draw(game, best);
    renderer.drawTimer(game);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const game = createGame(seed);
  let best = readBest();
  let last = performance.now();
  let lastPhase = game.phase;
  let lastFeedback = null;
  let lastPicks = '';
  let lastScore = -1;
  let lastLives = -1;
  let lastHint = -2;

  function handleActions() {
    const picked = input.takePick();
    if (picked !== -1 && game.phase === PHASE_PLAY) {
      if (pickTile(game, picked)) audio.pick();
    }
    const actions = input.takeActions();
    if (actions & ACTION_CONFIRM) {
      audio.unlock();
      if (game.phase === PHASE_TITLE || game.phase === PHASE_END) {
        startGame(game);
        audio.forge();
      }
    }
    if (game.phase !== PHASE_PLAY) return;
    if (actions & ACTION_FORGE) {
      const verdict = forge(game);
      if (verdict === 'correct') audio.correct();
      else if (verdict !== null) audio.wrong();
    } else if (actions & ACTION_CLEAR) {
      clearPicks(game);
    } else if (actions & ACTION_HINT) {
      if (useHint(game)) audio.pick();
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.25);
    last = now;
    handleActions();
    const before = game.phase;
    tick(game, dt);
    if (before === PHASE_PLAY && game.phase === PHASE_END) audio.timeout();
    if (game.phase === PHASE_END && game.score > best) {
      best = game.score;
      saveBest(best);
    }
    if (
      game.phase !== lastPhase
      || game.feedback !== lastFeedback
      || game.picks.join(',') !== lastPicks
      || game.score !== lastScore
      || game.lives !== lastLives
      || game.hintTile !== lastHint
    ) {
      renderer.draw(game, best);
      lastPhase = game.phase;
      lastFeedback = game.feedback;
      lastPicks = game.picks.join(',');
      lastScore = game.score;
      lastLives = game.lives;
      lastHint = game.hintTile;
    }
    if (game.phase === PHASE_PLAY || game.phase === 'feedback') renderer.drawTimer(game);
  }

  renderer.draw(game, best);
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
