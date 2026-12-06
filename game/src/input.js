// Ears and eyes: where the pointer is, what it hovers, and what the
// cursor should say. The cursor answers back — every hotspot names itself,
// and a held item names what it will be used on.
import { HOTSPOTS, ITEMS, STRIP } from './config.js';

export function createInput(canvas, world, onInventoryClick, onClick) {
  const state = { x: -1, y: -1, hover: null, hoverItem: null };

  function toGame(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * 1280,
      y: ((event.clientY - rect.top) / rect.height) * 800,
    };
  }

  function hotspotAt(x, y) {
    for (const hot of HOTSPOTS) {
      if (x >= hot.x && x <= hot.x + hot.w && y >= hot.y && y <= hot.y + hot.h) return hot;
    }
    return null;
  }

  function slotAt(x, y) {
    if (y < STRIP.y || y > STRIP.y + STRIP.height) return null;
    for (let i = 0; i < world.inventory.length; i += 1) {
      const sx = STRIP.x + i * (STRIP.slot + STRIP.gap);
      if (x >= sx && x <= sx + STRIP.slot) return world.inventory[i];
    }
    return null;
  }

  function refresh(event) {
    const p = toGame(event);
    state.x = p.x;
    state.y = p.y;
    state.hover = hotspotAt(p.x, p.y);
    state.hoverItem = slotAt(p.x, p.y);
    canvas.style.cursor = state.hover || state.hoverItem ? 'pointer' : 'default';
  }

  canvas.addEventListener('pointermove', refresh);
  canvas.addEventListener('pointerdown', (event) => {
    refresh(event);
    if (state.hoverItem) {
      onInventoryClick(state.hoverItem);
      return;
    }
    const p = toGame(event);
    onClick(p.x, p.y, state.hover ? state.hover.id : null);
  });
  return state;
}

/** The label that floats beside the cursor, if anything wants saying. */
export function cursorLabel(world, input) {
  if (input.hoverItem) {
    const item = ITEMS[input.hoverItem];
    if (world.selected === input.hoverItem) return `${item.label} — put it away`;
    return item.label;
  }
  if (input.hover) {
    if (world.selected) return `${ITEMS[world.selected].label} → ${input.hover.label}`;
    return input.hover.label;
  }
  return '';
}

/** Which hotspot, if any, a game-space point touches (for click routing). */
export function hotspotAtPoint(x, y) {
  for (const hot of HOTSPOTS) {
    if (x >= hot.x && x <= hot.x + hot.w && y >= hot.y && y <= hot.y + hot.h) return hot.id;
  }
  return null;
}
