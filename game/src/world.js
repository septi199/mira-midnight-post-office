// The story's memory: what Mira carries, what she has done, and what the
// room says back. Every click in the game ends here, and every line the
// player reads comes out of here — Tomas remembers, the lamp remembers,
// and the door remembers too.
import { STAND, WALK_Y } from './config.js';
import { createRandom, spread } from './random.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_END = 'end';

const INTRO_LINE = 'The last letter must reach the lighthouse keeper before dawn.';

/** A fresh night: Mira by the counter, lamp dark, Tomas asleep, door shut. */
export function createWorld(seed) {
  const random = createRandom(seed);
  return {
    seed,
    screen: SCREEN_TITLE,
    mira: { x: 230, dir: 1, walking: false, targetX: null, pending: null },
    inventory: ['letter', 'matches'],
    selected: null,
    lanternLit: false,
    keyRevealed: false,
    doorOpen: false,
    metTomas: false,
    delivered: false,
    dialogue: { text: INTRO_LINE, speaker: 'Mira', until: 0 },
    stars: spread(random, 48),
    dust: spread(random, 60),
    time: 0,
  };
}

export function startGame(world) {
  world.screen = SCREEN_PLAY;
  say(world, INTRO_LINE, 'Mira');
}

export function resetWorld(world) {
  const fresh = createWorld(world.seed);
  for (const key of Object.keys(fresh)) world[key] = fresh[key];
}

/** Put a line in the dialogue box; it lingers a few seconds, then fades. */
export function say(world, text, speaker) {
  world.dialogue = { text, speaker: speaker ?? '', until: world.time + 5200 };
}

/** Walk Mira toward x; when she arrives, run `then` (a hotspot id or null). */
export function walkTo(world, x, then) {
  world.mira.targetX = Math.max(60, Math.min(1220, x));
  world.mira.pending = then ?? null;
}

function arrive(world) {
  const job = world.mira.pending;
  world.mira.pending = null;
  if (job) interact(world, job);
}

export function stepWorld(world, dt) {
  world.time += dt * 1000;
  const mira = world.mira;
  if (mira.targetX !== null) {
    const dx = mira.targetX - mira.x;
    const step = 260 * dt;
    if (Math.abs(dx) <= step) {
      mira.x = mira.targetX;
      mira.targetX = null;
      mira.walking = false;
      arrive(world);
    } else {
      mira.x += Math.sign(dx) * step;
      mira.dir = dx > 0 ? 1 : -1;
      mira.walking = true;
    }
  } else {
    mira.walking = false;
  }
  if (world.dialogue.until && world.time > world.dialogue.until) {
    world.dialogue = { text: '', speaker: '', until: 0 };
  }
}

// ---- the puzzle: what each thing does, with and without an item in hand ----

function lightLantern(world) {
  world.lanternLit = true;
  world.keyRevealed = true;
  if (!world.inventory.includes('key')) world.inventory.push('key');
  say(world, 'The lamp flares gold — and something glints behind the glass: a brass key!', 'Mira');
}

function openDoor(world) {
  world.doorOpen = true;
  say(world, 'The anchor key turns. Dawn light spills in — the harbour road is waiting.', 'Mira');
  world.delivered = true;
  world.screen = SCREEN_END;
}

function talkTomas(world) {
  if (!world.metTomas) {
    world.metTomas = true;
    say(world, "Eh? … The lamp's gone out, lass. Light it, and I'll remember where I put that key.", 'Tomas');
  } else if (world.lanternLit && world.keyRevealed) {
    say(world, 'Ah — there she glows! Take the key, lass, and mind the dawn tide.', 'Tomas');
  } else if (world.lanternLit) {
    say(world, 'The light suits the old room. Now, where did I put that key…', 'Tomas');
  } else {
    say(world, 'Dark as a whale’s belly in here. Light the lamp first, lass.', 'Tomas');
  }
}

/** Use the selected item (or bare hands) on a hotspot. */
export function interact(world, hotspotId, itemId) {
  const item = itemId ?? world.selected;
  if (item) world.selected = null;
  switch (hotspotId) {
    case 'lantern':
      if (item === 'matches' && !world.lanternLit) lightLantern(world);
      else if (item === 'matches') say(world, 'The lamp already burns bright.', 'Mira');
      else if (item) say(world, 'The letter would only burn. Best not.', 'Mira');
      else if (world.lanternLit) say(world, 'The lamp burns warm and gold.', 'Mira');
      else say(world, 'Dark inside the glass. A match would wake it.', 'Mira');
      break;
    case 'tomas':
      if (item === 'letter') say(world, "Tomas squints at the seal. 'Lighthouse keeper, eh? Then be quick — the dawn tide waits for no letter.'", 'Tomas');
      else if (item === 'key') say(world, "'That's the spare, right enough. The door's the thing now, lass.'", 'Tomas');
      else if (item) say(world, 'Tomas waves the matches away. "Careful with those near my beard."', 'Tomas');
      else talkTomas(world);
      break;
    case 'door':
      if (item === 'key' && !world.doorOpen) openDoor(world);
      else if (item === 'key') say(world, 'The door already stands open to the dawn.', 'Mira');
      else if (item) say(world, 'That won’t open a door.', 'Mira');
      else if (world.doorOpen) say(world, 'The dawn is coming in. The harbour road waits.', 'Mira');
      else say(world, 'Locked tight. The keyhole is shaped like a tiny anchor.', 'Mira');
      break;
    case 'window':
      say(world, 'The harbour sleeps under a cold moon. Somewhere out there, the lighthouse blinks.', 'Mira');
      break;
    case 'parcels':
      say(world, 'Parcels for the morning post — none of them mine.', 'Mira');
      break;
    default:
      break;
  }
}

/** Clicking the floor: walk there. Clicking a hotspot: walk over, then use it. */
export function clickAt(world, x, y, hotspotId) {
  if (world.screen === SCREEN_TITLE) {
    startGame(world);
    return;
  }
  if (world.screen === SCREEN_END) {
    resetWorld(world);
    startGame(world);
    return;
  }
  if (y >= 724) return; // The inventory strip handles its own clicks.
  if (hotspotId) {
    walkTo(world, STAND[hotspotId] ?? x, hotspotId);
  } else if (y >= 560) {
    walkTo(world, x, null);
  }
}

export { WALK_Y };
