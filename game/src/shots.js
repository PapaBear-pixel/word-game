// The screenshot scenes behind ?shot=start|play|end. Each one plays the real
// rules forward from a fresh game with a fixed seed, so the frame is what a
// short game really looks like and the same seed always gives the same frame.
//
// start: the title screen with the rules.
// play: one round forged correctly, then round 2 in progress after a trap
//   guess — the feedback banner names the real word with the wrong meaning —
//   with one correct fragment picked.
// end: all ten rounds forged, with one trap guess on the first round, so the
//   end screen shows the score, the forged words and the accuracy.
import { FEEDBACK_SECONDS } from './config.js';
import { createGame, forge, pickTile, startGame, tick } from './game.js';

/** The two tile indexes holding the round's correct fragments. */
function correctPicks(game) {
  const round = game.rounds[game.roundIndex];
  return [game.tiles.indexOf(round.a), game.tiles.indexOf(round.b)];
}

/** Two tile indexes whose fragments fuse into a listed trap word, if any. */
function trapPicks(game) {
  const round = game.rounds[game.roundIndex];
  for (const trap of round.traps) {
    for (let i = 0; i < game.tiles.length; i += 1) {
      for (let j = 0; j < game.tiles.length; j += 1) {
        if (i !== j && game.tiles[i] + game.tiles[j] === trap) return [i, j];
      }
    }
  }
  return null;
}

/** Forge the current round correctly, then step past the feedback pause. */
function forgeCorrectAndAdvance(game) {
  const [first, second] = correctPicks(game);
  pickTile(game, first);
  pickTile(game, second);
  forge(game);
  tick(game, FEEDBACK_SECONDS + 0.1);
}

/** Forge a trap pair (a real word with the wrong meaning) if the round has one. */
function forgeTrap(game) {
  const trap = trapPicks(game);
  if (trap === null) return false;
  pickTile(game, trap[0]);
  pickTile(game, trap[1]);
  forge(game);
  return true;
}

/**
 * Set `game` to the named scene. Returns the game; the caller renders it.
 * `seed` fixes the round draw and tile order.
 */
export function stageShot(name, seed) {
  const game = createGame(seed);
  if (name !== 'play' && name !== 'end') return game;

  startGame(game);
  if (name === 'play') {
    // Round 1: forge it correctly.
    forgeCorrectAndAdvance(game);
    // Round 2: a trap guess first — a real word with the wrong meaning, so
    // the feedback names it and a life is lost — then pick one correct
    // fragment, leaving the round in progress with the trap message on the
    // banner. This is a state live play reaches after any wrong forge.
    forgeTrap(game);
    const [first] = correctPicks(game);
    pickTile(game, first);
    return game;
  }

  // end: one trap guess on round 1, then forge every round correctly.
  forgeTrap(game);
  while (game.phase === 'play') {
    forgeCorrectAndAdvance(game);
  }
  return game;
}
