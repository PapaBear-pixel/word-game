// Keyboard and mouse: tiles by click or keys 1-6, Enter forges, Backspace
// clears the picks, H hints, Space starts and restarts. Returns the actions
// the main loop drains each frame.

export const ACTION_CONFIRM = 1;
export const ACTION_FORGE = 2;
export const ACTION_CLEAR = 4;
export const ACTION_HINT = 8;

export function createInput(root, renderer) {
  let actions = 0;
  let picked = [];

  function queue(bits) {
    actions |= bits;
  }

  renderer.tilesBox.addEventListener('click', (event) => {
    const button = event.target.closest('.tile');
    if (button === null) return;
    picked.push(Number(button.dataset.index));
  });
  renderer.forgeButton.addEventListener('click', () => queue(ACTION_FORGE));
  renderer.hintButton.addEventListener('click', () => queue(ACTION_HINT));
  renderer.clearButton.addEventListener('click', () => queue(ACTION_CLEAR));
  root.querySelector('#start-button').addEventListener('click', () => queue(ACTION_CONFIRM));
  root.querySelector('#again-button').addEventListener('click', () => queue(ACTION_CONFIRM));

  document.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    const key = event.key;
    if (key >= '1' && key <= '6') {
      picked.push(Number(key) - 1);
    } else if (key === 'Enter') {
      queue(ACTION_FORGE | ACTION_CONFIRM);
    } else if (key === 'Backspace') {
      queue(ACTION_CLEAR);
      event.preventDefault();
    } else if (key === 'h' || key === 'H') {
      queue(ACTION_HINT);
    } else if (key === ' ') {
      queue(ACTION_CONFIRM);
      event.preventDefault();
    }
  });

  return {
    /** The next queued tile pick, or -1. Picks queue up so fast key presses are never lost. */
    takePick() {
      return picked.length > 0 ? picked.shift() : -1;
    },
    takeActions() {
      const value = actions;
      actions = 0;
      return value;
    },
  };
}
