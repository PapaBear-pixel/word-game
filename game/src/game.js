// The pure rules of WordForge: no DOM, no timers of its own, no randomness
// beyond the seeded generator it is handed. The renderer reads `state`; the
// input layer calls the functions below. Everything a test needs is here, so
// the whole game can be played headlessly in Node.
//
// A game: 10 rounds. Each round shows a clue and six fragments. Pick exactly
// two and forge them. The two fragments fuse into a word: the target word for
// the clue (correct), another real word (a trap: real word, wrong meaning), or
// no word at all. A correct forge scores and moves on; a wrong forge costs a
// life and the round continues; the round timer running out costs a life and
// moves on. Three lives lost ends the game.
import { BASE_POINTS, FEEDBACK_SECONDS, HINT_COST, LIVES, ROUNDS_PER_GAME, ROUND_SECONDS, STREAK_BONUS, TIME_BONUS_MAX } from './config.js';
import { createRandom, shuffled } from './random.js';
import { KNOWN_WORDS, ROUNDS } from './rounds.js';

export const PHASE_TITLE = 'title';
export const PHASE_PLAY = 'play';
export const PHASE_FEEDBACK = 'feedback';
export const PHASE_END = 'end';

/** Fuse two fragments, either order, into the word they make, if any. */
export function fuse(first, second) {
  const forward = first + second;
  const backward = second + first;
  if (KNOWN_WORDS.has(forward)) return forward;
  if (KNOWN_WORDS.has(backward)) return backward;
  return forward;
}

/** Start a game. `seed` fixes the round draw and the tile order. */
export function createGame(seed) {
  const random = createRandom(seed);
  const drawn = shuffled(ROUNDS, random).slice(0, ROUNDS_PER_GAME);
  const game = {
    phase: PHASE_TITLE,
    rounds: drawn,
    roundIndex: 0,
    score: 0,
    lives: LIVES,
    streak: 0,
    bestStreak: 0,
    correct: 0,
    wrong: 0,
    forged: [],
    picks: [],
    tiles: [],
    hintUsed: false,
    hintTile: -1,
    timeLeft: ROUND_SECONDS,
    feedback: null,
    feedbackLeft: 0,
    won: false,
    random,
  };
  return game;
}

function dealRound(game) {
  const round = game.rounds[game.roundIndex];
  game.tiles = shuffled([round.a, round.b, ...round.decoys], game.random);
  game.picks = [];
  game.hintUsed = false;
  game.hintTile = -1;
  game.timeLeft = ROUND_SECONDS;
}

export function currentRound(game) {
  return game.rounds[game.roundIndex];
}

export function startGame(game) {
  game.phase = PHASE_PLAY;
  game.roundIndex = 0;
  game.score = 0;
  game.lives = LIVES;
  game.streak = 0;
  game.bestStreak = 0;
  game.correct = 0;
  game.wrong = 0;
  game.forged = [];
  game.feedback = null;
  dealRound(game);
}

function endGame(game, won) {
  game.phase = PHASE_END;
  game.won = won;
  game.feedback = null;
  game.picks = [];
}

function advance(game) {
  game.roundIndex += 1;
  if (game.roundIndex >= ROUNDS_PER_GAME) {
    endGame(game, true);
    return;
  }
  game.phase = PHASE_PLAY;
  game.feedback = null;
  dealRound(game);
}

function loseLife(game) {
  game.lives -= 1;
  game.streak = 0;
  if (game.lives <= 0) endGame(game, false);
}

/** Pick or unpick tile `index` (0-5). Returns true when the pick changed. */
export function pickTile(game, index) {
  if (game.phase !== PHASE_PLAY) return false;
  if (index < 0 || index >= game.tiles.length) return false;
  const at = game.picks.indexOf(index);
  if (at !== -1) {
    game.picks.splice(at, 1);
    return true;
  }
  if (game.picks.length >= 2) return false;
  game.picks.push(index);
  return true;
}

export function clearPicks(game) {
  if (game.phase !== PHASE_PLAY) return false;
  game.picks = [];
  return true;
}

/** Reveal one of the round's two correct fragments. Costs points, once a round. */
export function useHint(game) {
  if (game.phase !== PHASE_PLAY || game.hintUsed) return false;
  const round = currentRound(game);
  const correct = [round.a, round.b];
  const candidates = game.tiles
    .map((tile, index) => ({ tile, index }))
    .filter(({ tile }) => correct.includes(tile) && !game.picks.includes(tile));
  if (candidates.length === 0) return false;
  const chosen = candidates[Math.floor(game.random() * candidates.length)];
  game.hintTile = chosen.index;
  game.hintUsed = true;
  game.score = Math.max(0, game.score - HINT_COST);
  return true;
}

/**
 * Forge the two picked fragments. Returns the verdict:
 * 'correct' | 'trap' | 'noword' | null (when fewer than two picks).
 * A correct forge scores, shows feedback, and moves on after a short pause;
 * a wrong forge costs a life and the round continues.
 */
export function forge(game) {
  if (game.phase !== PHASE_PLAY || game.picks.length !== 2) return null;
  const round = currentRound(game);
  const first = game.tiles[game.picks[0]];
  const second = game.tiles[game.picks[1]];
  const word = fuse(first, second);
  game.picks = [];
  if (word === round.target) {
    const timeBonus = Math.round((game.timeLeft / ROUND_SECONDS) * TIME_BONUS_MAX);
    const points = BASE_POINTS + timeBonus + game.streak * STREAK_BONUS;
    game.score += points;
    game.correct += 1;
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    game.forged.push(word);
    game.feedback = {
      kind: 'correct',
      word,
      text: `${first} + ${second} = ${word} — that's the one! +${points} points.`,
    };
    game.feedbackLeft = FEEDBACK_SECONDS;
    game.phase = PHASE_FEEDBACK;
    return 'correct';
  }
  game.wrong += 1;
  const isTrap = round.traps.includes(word);
  game.feedback = {
    kind: isTrap ? 'trap' : 'noword',
    word,
    text: isTrap
      ? `${first} + ${second} = ${word} — a real word, but not what the clue wants.`
      : `${first} + ${second} = ${word} — that's not a word. Try two others.`,
  };
  loseLife(game);
  return isTrap ? 'trap' : 'noword';
}

/** Advance the clock by `dt` seconds: round timer and feedback pause. */
export function tick(game, dt) {
  if (game.phase === PHASE_PLAY) {
    game.timeLeft -= dt;
    if (game.timeLeft <= 0) {
      game.timeLeft = 0;
      const round = currentRound(game);
      game.feedback = {
        kind: 'timeout',
        word: round.target,
        text: `Time! The word was ${round.target}.`,
      };
      game.feedbackLeft = FEEDBACK_SECONDS;
      game.phase = PHASE_FEEDBACK;
      loseLife(game);
      if (game.phase === PHASE_END) return;
    }
  } else if (game.phase === PHASE_FEEDBACK) {
    game.feedbackLeft -= dt;
    if (game.feedbackLeft <= 0) advance(game);
  }
}

/** The share of the round timer left, 0 to 1. */
export function timeShare(game) {
  return Math.max(0, Math.min(1, game.timeLeft / ROUND_SECONDS));
}
