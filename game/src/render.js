// The painter's frame: room first, people second, words and pockets last.
// Title and dawn overlays sit on top. Everything readable at a glance,
// even shrunk to a contact sheet.
import { ITEMS, PALETTE, STRIP, VIEW } from './config.js';
import {
  brassLantern, drawItemIcon, floorBoards, keyOnHook, mira, nightWindow,
  oakDoor, oldTomas, parcelsAndCounter, plankWall, stove,
} from './art.js';
import { SCREEN_END, SCREEN_TITLE } from './world.js';
import { cursorLabel } from './input.js';

function dialogueBox(ctx, world) {
  const line = world.dialogue;
  if (!line.text) return;
  ctx.save();
  ctx.fillStyle = 'rgba(20, 16, 10, 0.82)';
  ctx.beginPath();
  ctx.roundRect(180, 22, 920, 84, 12);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(180, 22, 920, 84, 12);
  ctx.stroke();
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = 'italic 21px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const words = line.text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > 860 && current) {
      lines.push(current);
      current = word;
    } else current = test;
  }
  lines.push(current);
  lines.forEach((text, i) => {
    ctx.fillText(text, 640, 48 + i * 26 - (lines.length - 1) * 13);
  });
  if (line.speaker) {
    ctx.fillStyle = PALETTE.brass;
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(line.speaker.toUpperCase(), 200, 40);
  }
  ctx.restore();
}

function inventoryStrip(ctx, world, input) {
  ctx.save();
  ctx.fillStyle = '#171008';
  ctx.fillRect(0, STRIP.y, VIEW.width, STRIP.height);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(0, STRIP.y, VIEW.width, 6);
  world.inventory.forEach((id, i) => {
    const x = STRIP.x + i * (STRIP.slot + STRIP.gap);
    const y = STRIP.y + 6;
    const selected = world.selected === id;
    ctx.fillStyle = selected ? '#3a2c14' : '#241a10';
    ctx.beginPath();
    ctx.roundRect(x, y, STRIP.slot, STRIP.slot, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? PALETTE.brass : '#5a4a30';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.beginPath();
    ctx.roundRect(x, y, STRIP.slot, STRIP.slot, 8);
    ctx.stroke();
    drawItemIcon(ctx, id, x + 10, y + 10);
  });
  ctx.fillStyle = '#c9b48a';
  ctx.font = '15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const hint = world.selected
    ? `Holding ${ITEMS[world.selected].label} — click something to use it, or click it again to put it away.`
    : 'Click a pocket to pick an object up. Click the floor to walk.';
  ctx.fillText(hint, STRIP.x + world.inventory.length * (STRIP.slot + STRIP.gap) + 16, STRIP.y + 38);
  ctx.restore();
}

function titleOverlay(ctx, world) {
  ctx.save();
  ctx.fillStyle = 'rgba(6, 10, 22, 0.72)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = 'bold 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Mira and the', 640, 268);
  ctx.fillText('Midnight Post Office', 640, 332);
  ctx.fillStyle = PALETTE.brass;
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('A tiny point-and-click tale in one room', 640, 384);
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = '20px Georgia, serif';
  ctx.fillText('Click to begin — walk with a click, use what you carry.', 640, 470);
  ctx.fillStyle = PALETTE.brass;
  ctx.font = '16px Georgia, serif';
  ctx.fillText('The last letter must reach the lighthouse keeper before dawn.', 640, 508);
  ctx.restore();
}

function endOverlay(ctx) {
  ctx.save();
  const dawn = ctx.createLinearGradient(0, 0, 0, VIEW.height);
  dawn.addColorStop(0, 'rgba(255, 179, 107, 0.62)');
  dawn.addColorStop(1, 'rgba(255, 214, 150, 0.55)');
  ctx.fillStyle = dawn;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.fillStyle = '#3a2410';
  ctx.font = 'bold 58px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.shadowColor = 'rgba(255, 240, 210, 0.9)';
  ctx.shadowBlur = 18;
  ctx.fillText('DELIVERED', 640, 330);
  ctx.font = 'italic 23px Georgia, serif';
  ctx.fillText('Mira slipped the letter into the keeper’s hands', 640, 392);
  ctx.fillText('as the sun broke over the harbour.', 640, 426);
  ctx.font = '20px Georgia, serif';
  ctx.fillText('Click to play again.', 640, 500);
  ctx.restore();
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = VIEW.width * dpr;
  canvas.height = VIEW.height * dpr;
  ctx.scale(dpr, dpr);

  function draw(world, input) {
    ctx.clearRect(0, 0, VIEW.width, VIEW.height);
    plankWall(ctx);
    nightWindow(ctx, world.stars, world.time);
    parcelsAndCounter(ctx);
    oakDoor(ctx, world.doorOpen, world.time);
    brassLantern(ctx, world.lanternLit, world.time);
    keyOnHook(ctx, world.lanternLit && world.keyRevealed, world.time);
    stove(ctx, world.lanternLit);
    oldTomas(ctx, world.metTomas, world.time);
    floorBoards(ctx, world.dust);
    mira(ctx, world.mira.x, world.mira.dir, world.mira.walking, world.time);
    dialogueBox(ctx, world);
    inventoryStrip(ctx, world, input);
    // The cursor's label, floating where the pointer is.
    if (input && input.x >= 0) {
      const label = cursorLabel(world, input);
      if (label) {
        ctx.save();
        ctx.font = '15px Georgia, serif';
        const w = ctx.measureText(label).width + 20;
        const lx = Math.min(input.x + 18, VIEW.width - w - 8);
        const ly = Math.min(input.y + 20, VIEW.height - 34);
        ctx.fillStyle = 'rgba(20, 16, 10, 0.9)';
        ctx.beginPath();
        ctx.roundRect(lx, ly, w, 26, 6);
        ctx.fill();
        ctx.fillStyle = PALETTE.parchment;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, lx + 10, ly + 14);
        ctx.restore();
      }
    }
    if (world.screen === SCREEN_TITLE) titleOverlay(ctx, world);
    if (world.screen === SCREEN_END) endOverlay(ctx);
  }
  return { draw };
}
