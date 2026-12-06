// Every brushstroke: the room, its furniture and its people, painted with
// canvas shapes and gradients. Nothing here knows the puzzle; it only draws
// what the world says is true (lantern lit, door open, Tomas awake).
import { FLOOR_Y, PALETTE, VIEW } from './config.js';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function plankWall(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR_Y);
  g.addColorStop(0, PALETTE.wallTop);
  g.addColorStop(1, PALETTE.wallBottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW.width, FLOOR_Y);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 70; y < FLOOR_Y; y += 70) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(VIEW.width, y);
    ctx.stroke();
  }
  ctx.fillStyle = '#0a1224';
  ctx.fillRect(0, FLOOR_Y - 14, VIEW.width, 14);
}

function floorBoards(ctx, dust) {
  const g = ctx.createLinearGradient(0, FLOOR_Y, 0, VIEW.height);
  g.addColorStop(0, PALETTE.floorTop);
  g.addColorStop(1, PALETTE.floorBottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, FLOOR_Y, VIEW.width, VIEW.height - FLOOR_Y);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let x = 40; x < VIEW.width; x += 118) {
    ctx.beginPath();
    ctx.moveTo(x, FLOOR_Y);
    ctx.lineTo(x - 24, VIEW.height);
    ctx.stroke();
  }
  // A worn round rug where Mira crosses the room.
  ctx.fillStyle = '#7a2e35';
  ctx.beginPath();
  ctx.ellipse(640, 668, 300, 52, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(640, 668, 268, 40, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  for (let i = 0; i < dust.length; i += 3) {
    ctx.fillRect(dust[i] * VIEW.width, FLOOR_Y + dust[i + 1] * 200, 3, 3);
  }
}

function nightWindow(ctx, stars, time) {
  ctx.save();
  ctx.fillStyle = '#0b1526';
  roundRect(ctx, 88, 86, 248, 252, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.wood;
  ctx.lineWidth = 12;
  roundRect(ctx, 88, 86, 248, 252, 10);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(212, 92);
  ctx.lineTo(212, 332);
  ctx.moveTo(94, 212);
  ctx.lineTo(330, 212);
  ctx.stroke();
  // Sky, moon and a blinking lighthouse out at sea.
  const sky = ctx.createLinearGradient(0, 92, 0, 332);
  sky.addColorStop(0, '#060d1f');
  sky.addColorStop(1, '#274b7a');
  ctx.fillStyle = sky;
  ctx.fillRect(98, 96, 228, 226);
  ctx.fillStyle = '#fff';
  for (let i = 0; i < stars.length; i += 2) {
    const tw = 0.5 + 0.5 * Math.sin(time / 700 + i * 2.1);
    ctx.globalAlpha = 0.35 + 0.6 * tw;
    ctx.fillRect(104 + stars[i] * 216, 102 + stars[i + 1] * 120, 2, 2);
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#f4ead0';
  ctx.beginPath();
  ctx.arc(288, 138, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(244,234,208,0.25)';
  ctx.beginPath();
  ctx.arc(288, 138, 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#12365e';
  ctx.fillRect(98, 268, 228, 54);
  ctx.strokeStyle = 'rgba(244,234,208,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(120, 292);
  ctx.lineTo(310, 292);
  ctx.stroke();
  // The lighthouse blinks, slow and patient.
  const blink = (Math.sin(time / 1400) + 1) / 2;
  ctx.fillStyle = `rgba(255, 220, 130, ${0.25 + 0.75 * blink})`;
  ctx.beginPath();
  ctx.arc(150, 252, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function stove(ctx, lit) {
  ctx.save();
  ctx.fillStyle = '#3a414e';
  roundRect(ctx, 1052, 330, 150, 230, 12);
  ctx.fill();
  ctx.strokeStyle = '#6b7482';
  ctx.lineWidth = 4;
  roundRect(ctx, 1052, 330, 150, 230, 12);
  ctx.stroke();
  ctx.fillStyle = '#2c313a';
  ctx.fillRect(1082, 120, 90, 214);
  const glow = lit ? 1 : 0.55;
  const fire = ctx.createRadialGradient(1127, 470, 6, 1127, 470, 60);
  fire.addColorStop(0, `rgba(255, 170, 60, ${0.85 * glow})`);
  fire.addColorStop(1, 'rgba(255, 120, 30, 0)');
  ctx.fillStyle = fire;
  ctx.beginPath();
  ctx.arc(1127, 470, 60, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a18';
  roundRect(ctx, 1088, 440, 78, 62, 8);
  ctx.fill();
  ctx.fillStyle = `rgba(255, ${lit ? 190 : 120}, 60, ${lit ? 0.95 : 0.5})`;
  ctx.beginPath();
  ctx.moveTo(1100, 496);
  ctx.quadraticCurveTo(1112, 452, 1127, 470);
  ctx.quadraticCurveTo(1142, 452, 1154, 496);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function oakDoor(ctx, open, time) {
  ctx.save();
  if (open) {
    // Dawn pours through the open doorway.
    const dawn = ctx.createLinearGradient(556, 0, 768, 0);
    dawn.addColorStop(0, '#ffd9a0');
    dawn.addColorStop(0.5, '#ff9e57');
    dawn.addColorStop(1, '#7ec8e3');
    ctx.fillStyle = dawn;
    ctx.fillRect(556, 138, 212, 424);
    ctx.fillStyle = '#fff3d6';
    ctx.beginPath();
    ctx.arc(662, 240, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5d7d8c';
    ctx.fillRect(556, 470, 212, 92);
    ctx.fillStyle = '#3d6b4f';
    ctx.beginPath();
    ctx.moveTo(556, 470);
    ctx.lineTo(640, 420);
    ctx.lineTo(768, 470);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.fillStyle = PALETTE.woodDark;
    roundRect(ctx, 556, 138, 212, 424, 8);
    ctx.fill();
    ctx.strokeStyle = PALETTE.woodLight;
    ctx.lineWidth = 5;
    roundRect(ctx, 576, 160, 76, 170, 6);
    ctx.stroke();
    roundRect(ctx, 672, 160, 76, 170, 6);
    ctx.stroke();
    roundRect(ctx, 576, 352, 76, 180, 6);
    ctx.stroke();
    roundRect(ctx, 672, 352, 76, 180, 6);
    ctx.stroke();
    // Anchor keyhole and brass handle.
    ctx.fillStyle = '#2b1c0e';
    ctx.beginPath();
    ctx.arc(662, 380, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(658, 384, 8, 22);
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(662, 380, 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(742, 350, 10, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function brassLantern(ctx, lit, time) {
  ctx.save();
  const cx = 810;
  ctx.strokeStyle = '#1a1a1a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx, 96);
  ctx.lineTo(cx, 128);
  ctx.stroke();
  if (lit) {
    const flicker = 0.85 + 0.15 * Math.sin(time / 180);
    const glow = ctx.createRadialGradient(cx, 205, 8, cx, 205, 190 * flicker);
    glow.addColorStop(0, 'rgba(255, 200, 90, 0.5)');
    glow.addColorStop(1, 'rgba(255, 200, 90, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, 205, 190 * flicker, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.moveTo(cx - 26, 128);
  ctx.lineTo(cx + 26, 128);
  ctx.lineTo(cx + 18, 146);
  ctx.lineTo(cx - 18, 146);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = lit ? 'rgba(255, 214, 110, 0.95)' : 'rgba(180, 200, 220, 0.28)';
  ctx.fillRect(cx - 22, 146, 44, 84);
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 5;
  ctx.strokeRect(cx - 22, 146, 44, 84);
  ctx.beginPath();
  ctx.moveTo(cx - 22, 146);
  ctx.lineTo(cx + 22, 230);
  ctx.moveTo(cx + 22, 146);
  ctx.lineTo(cx - 22, 230);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.moveTo(cx - 18, 230);
  ctx.lineTo(cx + 18, 230);
  ctx.lineTo(cx + 26, 248);
  ctx.lineTo(cx - 26, 248);
  ctx.closePath();
  ctx.fill();
  if (lit) {
    ctx.fillStyle = '#ffdf8a';
    ctx.beginPath();
    ctx.ellipse(cx, 200, 7, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function keyOnHook(ctx, visible, time) {
  if (!visible) return;
  ctx.save();
  const tw = 0.6 + 0.4 * Math.sin(time / 240);
  ctx.globalAlpha = tw;
  ctx.strokeStyle = '#ffe9a8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(872, 300, 16, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(872, 300, 9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(872, 309);
  ctx.lineTo(872, 336);
  ctx.moveTo(872, 326);
  ctx.lineTo(884, 326);
  ctx.moveTo(872, 336);
  ctx.lineTo(884, 336);
  ctx.stroke();
  ctx.restore();
}

function parcelsAndCounter(ctx) {
  ctx.save();
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(52, 428, 380, 26);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(52, 454, 380, 106);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  for (let x = 90; x < 430; x += 56) {
    ctx.beginPath();
    ctx.moveTo(x, 454);
    ctx.lineTo(x, 560);
    ctx.stroke();
  }
  // Three parcels, twine and all.
  const boxes = [
    { x: 78, y: 386, w: 92, h: 42, c: '#b08d5f' },
    { x: 188, y: 372, w: 110, h: 56, c: '#8a6f4d' },
    { x: 316, y: 392, w: 84, h: 36, c: '#c2a878' },
  ];
  for (const b of boxes) {
    ctx.fillStyle = b.c;
    ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.strokeStyle = '#5a3d24';
    ctx.lineWidth = 3;
    ctx.strokeRect(b.x, b.y, b.w, b.h);
    ctx.beginPath();
    ctx.moveTo(b.x + b.w / 2, b.y);
    ctx.lineTo(b.x + b.w / 2, b.y + b.h);
    ctx.stroke();
  }
  // A potted geranium keeps the counter company.
  ctx.fillStyle = '#a34a3a';
  ctx.beginPath();
  ctx.moveTo(392, 428);
  ctx.lineTo(428, 428);
  ctx.lineTo(420, 398);
  ctx.lineTo(400, 398);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4d7a3a';
  ctx.beginPath();
  ctx.arc(410, 384, 16, 0, Math.PI * 2);
  ctx.arc(396, 392, 10, 0, Math.PI * 2);
  ctx.arc(424, 392, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function oldTomas(ctx, awake, time) {
  ctx.save();
  // Armchair.
  ctx.fillStyle = '#5d2f33';
  roundRect(ctx, 852, 420, 196, 140, 18);
  ctx.fill();
  roundRect(ctx, 852, 356, 196, 96, 18);
  ctx.fill();
  ctx.fillStyle = '#7a3d42';
  roundRect(ctx, 866, 372, 168, 66, 12);
  ctx.fill();
  // Tomas: round sailor, white beard, navy cap.
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath();
  ctx.arc(950, 392, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2f2f2';
  ctx.beginPath();
  ctx.arc(950, 414, 26, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = '#1e3a5f';
  ctx.beginPath();
  ctx.arc(950, 372, 34, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(914, 366, 72, 8);
  if (awake) {
    ctx.fillStyle = '#1a1a1a';
    ctx.beginPath();
    ctx.arc(938, 390, 3, 0, Math.PI * 2);
    ctx.arc(962, 390, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(950, 404, 8, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else {
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(932, 390);
    ctx.lineTo(944, 390);
    ctx.moveTo(956, 390);
    ctx.lineTo(968, 390);
    ctx.stroke();
    // Sleep bubbles drift up.
    const rise = (time / 1400) % 1;
    ctx.fillStyle = `rgba(220, 235, 255, ${0.9 - rise})`;
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('z', 988, 360 - rise * 46);
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText('z', 1002, 344 - rise * 40);
  }
  // Striped shirt and folded arms.
  ctx.fillStyle = '#e8e4da';
  roundRect(ctx, 906, 428, 88, 92, 16);
  ctx.fill();
  ctx.strokeStyle = '#1e3a5f';
  ctx.lineWidth = 5;
  for (let y = 444; y < 516; y += 16) {
    ctx.beginPath();
    ctx.moveTo(908, y);
    ctx.lineTo(992, y);
    ctx.stroke();
  }
  ctx.restore();
}

function mira(ctx, x, dir, walking, time) {
  ctx.save();
  const bob = walking ? Math.sin(time / 90) * 4 : Math.sin(time / 900) * 1.5;
  const legSwing = walking ? Math.sin(time / 90) * 12 : 0;
  ctx.translate(x, 660 + bob * 0.4);
  ctx.scale(dir, 1);
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 96, 34, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // Cloak.
  ctx.fillStyle = '#a8232e';
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.quadraticCurveTo(26, 10, 24, 52);
  ctx.lineTo(18, 92);
  ctx.lineTo(-18, 92);
  ctx.lineTo(-24, 52);
  ctx.quadraticCurveTo(-26, 10, 0, 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7d1620';
  ctx.beginPath();
  ctx.moveTo(-24, 52);
  ctx.lineTo(24, 52);
  ctx.lineTo(18, 92);
  ctx.lineTo(-18, 92);
  ctx.closePath();
  ctx.fill();
  // Hood and face.
  ctx.fillStyle = '#a8232e';
  ctx.beginPath();
  ctx.arc(0, -2, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f0c39a';
  ctx.beginPath();
  ctx.arc(4, 0, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2b2118';
  ctx.beginPath();
  ctx.arc(8, -2, 2, 0, Math.PI * 2);
  ctx.fill();
  // Satchel and boots.
  ctx.fillStyle = '#6b4a26';
  ctx.fillRect(-26, 34, 16, 20);
  ctx.fillStyle = '#3a2a18';
  ctx.fillRect(-14 + legSwing * 0.4, 88, 12, 8);
  ctx.fillRect(2 - legSwing * 0.4, 88, 12, 8);
  ctx.restore();
}

/** A little icon for one inventory item, drawn at (x, y) in a 44px box. */
export function drawItemIcon(ctx, id, x, y) {
  ctx.save();
  ctx.translate(x, y);
  if (id === 'letter') {
    ctx.fillStyle = '#f6efdd';
    ctx.fillRect(0, 6, 44, 30);
    ctx.strokeStyle = '#8a7a5f';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 6, 44, 30);
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.lineTo(22, 26);
    ctx.lineTo(44, 6);
    ctx.stroke();
    ctx.fillStyle = '#a8232e';
    ctx.beginPath();
    ctx.arc(22, 24, 6, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'matches') {
    ctx.fillStyle = '#3d5a80';
    ctx.fillRect(2, 10, 40, 24);
    ctx.fillStyle = '#e8e4da';
    ctx.fillRect(2, 10, 40, 8);
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(12, 6);
    ctx.lineTo(18, -4);
    ctx.moveTo(24, 6);
    ctx.lineTo(30, -4);
    ctx.stroke();
    ctx.fillStyle = '#e25822';
    ctx.beginPath();
    ctx.arc(18, -5, 3, 0, Math.PI * 2);
    ctx.arc(30, -5, 3, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'key') {
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(12, 18, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(20, 22);
    ctx.lineTo(40, 34);
    ctx.moveTo(34, 28);
    ctx.lineTo(38, 34);
    ctx.moveTo(38, 32);
    ctx.lineTo(42, 38);
    ctx.stroke();
  }
  ctx.restore();
}

export { plankWall, floorBoards, nightWindow, stove, oakDoor, brassLantern, keyOnHook, parcelsAndCounter, oldTomas, mira };
