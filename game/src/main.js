// Boot and the one loop: input every frame, the world in fixed 1/60 s
// steps, paint what is there. ?seed=N fixes the night's stars.
// ?shot=start|talk|light|dawn (with &seed=N) stages that scene instead of
// running the loop, paints it twice and sets window.__shotReady.
import { clickAt, createWorld, interact, startGame, stepWorld } from './world.js';
import { createInput } from './input.js';
import { createRenderer } from './render.js';
import { playChime, playClick, playCreak, playFanfare, unlockSound } from './sound.js';
import { stageShot } from './shots.js';

const STEP = 1 / 60;
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : 7;

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const world = createWorld(seed);
const renderer = createRenderer(canvas);

function announce(message) {
  status.textContent = message;
}

function runShot(name) {
  const scene = stageShot(name, world);
  let painted = 0;
  function paint() {
    renderer.draw(world, { x: -1, y: -1, hover: null, hoverItem: null });
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(
    canvas,
    world,
    (itemId) => {
      unlockSound();
      playClick();
      world.selected = world.selected === itemId ? null : itemId;
      announce(world.selected ? `Holding ${itemId}.` : 'Put away.');
    },
    (x, y, hotspotId) => {
      unlockSound();
      if (world.screen === 'title') {
        startGame(world);
        announce('Playing. The last letter must reach the lighthouse keeper before dawn.');
        return;
      }
      if (world.screen === 'end') {
        const fresh = createWorld(world.seed);
        for (const key of Object.keys(fresh)) world[key] = fresh[key];
        startGame(world);
        announce('A new night begins.');
        return;
      }
      playClick();
      const before = world.lanternLit;
      const doorWas = world.doorOpen;
      clickAt(world, x, y, hotspotId);
      if (world.lanternLit && !before) playChime();
      if (world.doorOpen && !doorWas) {
        playCreak();
        setTimeout(playFanfare, 400);
      }
    },
  );
  let accumulator = 0;
  let last = performance.now();

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    while (accumulator >= STEP) {
      stepWorld(world, STEP);
      accumulator -= STEP;
    }
    renderer.draw(world, input);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) accumulator = 0;
  });

  announce('Mira and the Midnight Post Office. Click to begin.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
