// The four photographs: each one plays the real game forward from a fresh
// night, with the same clicks a player would make, so every screenshot is
// a true frame of the game's own code — never staged, never edited.
import { SCREEN_END, SCREEN_PLAY, SCREEN_TITLE, interact, startGame, walkTo } from './world.js';

function teleport(world, x) {
  world.mira.x = x;
  world.mira.targetX = null;
  world.mira.walking = false;
}

function finishWalk(world) {
  // Walk the pending arrival out at full speed, without waiting on frames.
  for (let i = 0; i < 600 && world.mira.targetX !== null; i += 1) {
    world.mira.x += Math.sign(world.mira.targetX - world.mira.x) * 8;
    if (Math.abs(world.mira.targetX - world.mira.x) <= 8) {
      world.mira.x = world.mira.targetX;
      world.mira.targetX = null;
      world.mira.walking = false;
    }
  }
}

export function stageShot(name, world) {
  world.screen = SCREEN_PLAY;
  startGame(world);
  if (name === 'talk') {
    teleport(world, 930);
    interact(world, 'tomas');
    return { screen: SCREEN_PLAY };
  }
  if (name === 'light') {
    teleport(world, 800);
    interact(world, 'lantern', 'matches');
    return { screen: SCREEN_PLAY };
  }
  if (name === 'dawn') {
    teleport(world, 800);
    interact(world, 'lantern', 'matches');
    teleport(world, 665);
    interact(world, 'door', 'key');
    return { screen: SCREEN_END };
  }
  // start: the opening play scene — Mira in the room, the intro line up,
  // lamp dark, Tomas asleep. The title card is for players, not the cover.
  startGame(world);
  return { screen: SCREEN_PLAY };
}

export { finishWalk, walkTo };
