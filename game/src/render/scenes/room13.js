import { drawDoor, drawShelf, drawWallPlanks, drawWindow } from './houseParts.js';
import { drawLampGlow, drawPaper, drawPuddle, drawSteam, drawWetFloor, fillRoundRect, paintTexture, polygon, roughLine } from '../paint.js';

function drawBed(ctx, x, y) {
  ctx.fillStyle = '#33231e';
  ctx.fillRect(x + 16, y + 96, 306, 30);
  polygon(ctx, [[x, y + 42], [x + 322, y + 28], [x + 336, y + 96], [x + 14, y + 108]], '#8e4d45', '#311e1c', 2);
  polygon(ctx, [[x + 18, y + 36], [x + 152, y + 31], [x + 158, y + 72], [x + 22, y + 78]], '#d0b889', '#5d4230', 1.5);
  ctx.strokeStyle = '#5b2e32';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 170, y + 38);
  ctx.lineTo(x + 306, y + 84);
  ctx.stroke();
  ctx.fillStyle = '#251c19';
  ctx.fillRect(x + 10, y + 108, 24, 54);
  ctx.fillRect(x + 292, y + 102, 24, 60);
}

function drawTapeDeck(ctx, x, y, powered, tapeInserted) {
  fillRoundRect(ctx, x, y, 190, 104, 8, '#242c2b', '#0e1818', 3);
  fillRoundRect(ctx, x + 18, y + 20, 108, 48, 4, '#111a1b', '#4b5650', 2);
  ctx.fillStyle = '#c5c9b7';
  ctx.beginPath();
  ctx.arc(x + 43, y + 44, 12, 0, Math.PI * 2);
  ctx.arc(x + 93, y + 44, 12, 0, Math.PI * 2);
  ctx.fill();
  if (tapeInserted) {
    ctx.fillStyle = '#0c1112';
    ctx.fillRect(x + 24, y + 24, 96, 40);
    ctx.strokeStyle = '#c4b98b';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 24, y + 24, 96, 40);
  }
  ctx.fillStyle = powered ? '#83d58c' : '#1b2422';
  ctx.beginPath();
  ctx.arc(x + 164, y + 24, 5, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 4; i += 1) {
    ctx.fillStyle = '#7c847a';
    ctx.fillRect(x + 142 + i * 10, y + 68, 7, 18);
  }
}

function drawDesk(ctx, x, y) {
  polygon(ctx, [[x, y + 72], [x + 246, y + 72], [x + 228, y + 110], [x + 16, y + 110]], '#674431', '#2a1b16', 2);
  ctx.fillStyle = '#3b281f';
  ctx.fillRect(x + 24, y + 108, 16, 122);
  ctx.fillRect(x + 202, y + 108, 16, 122);
  drawPaper(ctx, x + 20, y + 10, 76, 58, -0.08, '#e0cfa5');
  drawPaper(ctx, x + 122, y + 4, 92, 62, 0.05, '#d9c89d');
  ctx.strokeStyle = '#9a513e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x + 94, y + 54, 28, 0.2, Math.PI * 1.4);
  ctx.stroke();
}

function drawWardrobe(ctx, x, y, shardMissing, time) {
  fillRoundRect(ctx, x, y, 178, 364, 6, '#5a3a2c', '#211614', 3);
  const mirror = ctx.createLinearGradient(x + 34, y + 28, x + 136, y + 288);
  mirror.addColorStop(0, '#294f55');
  mirror.addColorStop(0.45, '#8a9f91');
  mirror.addColorStop(1, '#d5a75b');
  ctx.fillStyle = mirror;
  ctx.fillRect(x + 32, y + 28, 106, 292);
  ctx.strokeStyle = 'rgba(232,238,209,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 44, y + 54);
  ctx.lineTo(x + 124, y + 260);
  ctx.stroke();
  ctx.strokeStyle = '#1d2828';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 80, y + 36);
  ctx.lineTo(x + 94, y + 128);
  ctx.lineTo(x + 74, y + 202);
  ctx.lineTo(x + 104, y + 306);
  ctx.stroke();
  if (!shardMissing) {
    ctx.save();
    ctx.globalAlpha = 0.5 + Math.sin(time * 4) * 0.1;
    ctx.fillStyle = '#d7f0e6';
    ctx.beginPath();
    ctx.arc(x + 76, y + 298, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#c7964b';
  ctx.beginPath();
  ctx.arc(x + 154, y + 184, 5, 0, Math.PI * 2);
  ctx.fill();
}

function drawLeak(ctx, x, y, time) {
  ctx.save();
  ctx.fillStyle = 'rgba(77,58,35,0.36)';
  ctx.beginPath();
  ctx.ellipse(x + 80, y + 30, 88, 34, 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(150,111,68,0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(x + 80, y + 30, 70, 24, 0.08, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#a8c9c2';
  const yy = y + 58 + ((time * 48) % 92);
  ctx.beginPath();
  ctx.ellipse(x + 82, yy, 2.8, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawTile(ctx, x, y, glint, open) {
  ctx.save();
  polygon(ctx, [[x, y + 18], [x + 146, y + 6], [x + 154, y + 48], [x + 6, y + 62]], open ? '#2b3834' : '#3c5550', open ? '#101b19' : '#192d2b', 2);
  if (glint && !open) {
    ctx.strokeStyle = '#ffd986';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 18, y + 35);
    ctx.lineTo(x + 126, y + 24);
    ctx.stroke();
  }
  ctx.restore();
}

function drawBatikShirt(ctx, x, y) {
  ctx.strokeStyle = '#b7ad8f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 29, y - 8);
  ctx.quadraticCurveTo(x + 34, y + 2, x + 28, y + 12);
  ctx.stroke();
  polygon(ctx, [[x + 8, y + 18], [x + 50, y + 18], [x + 58, y + 48], [x + 48, y + 54], [x + 46, y + 112], [x + 10, y + 112], [x + 8, y + 54], [x, y + 48]], '#58476c', '#201b2c', 1.5);
  ctx.strokeStyle = '#c39a52';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.arc(x + 18 + (i % 2) * 18, y + 34 + i * 15, 6, 0, Math.PI * 1.6);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(167,210,204,0.28)';
  ctx.fillRect(x + 45, y + 48, 7, 34);
}

function drawReceiptTin(ctx, x, y) {
  fillRoundRect(ctx, x, y + 18, 118, 48, 7, '#7a4e39', '#241814', 2);
  fillRoundRect(ctx, x + 8, y, 102, 28, 8, '#a36a45', '#2d1c15', 2);
  ctx.fillStyle = '#e2d0a4';
  for (let i = 0; i < 4; i += 1) {
    ctx.save();
    ctx.translate(x + 18 + i * 21, y + 24 - i * 2);
    ctx.rotate((i - 1.5) * 0.06);
    ctx.fillRect(0, 0, 34, 22);
    ctx.restore();
  }
  ctx.fillStyle = '#5b2e28';
  ctx.font = '700 9px system-ui, sans-serif';
  ctx.fillText('COPY — SURVEY', x + 20, y + 50);
}

export function paintRoom13(ctx, state, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, 720);
  sky.addColorStop(0, '#071c22');
  sky.addColorStop(0.58, '#15332f');
  sky.addColorStop(1, '#081b1b');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 720);

  drawWallPlanks(ctx, 76, 104, 1104, 490, '#3b5548', 190);
  drawDoor(ctx, 8, 228, 112, 350, '#44312d', true, '');
  drawWindow(ctx, 504, 134, 194, 210, false, true);
  ctx.fillStyle = 'rgba(220,137,62,0.16)';
  ctx.fillRect(566, 150, 30, 184);

  drawShelf(ctx, 142, 260, 224, 7, 32);
  drawPaper(ctx, 178, 194, 44, 52, 0.03, '#c5b088');
  drawPaper(ctx, 244, 188, 46, 58, -0.04, '#d7c49a');
  drawPaper(ctx, 310, 196, 42, 50, 0.06, '#c8ae85');
  drawLeak(ctx, 364, 96, time);

  drawWetFloor(ctx, 602, { shadow: '#142c2b', warm: '#d79c47' }, 91);
  paintTexture(ctx, 84, 560, 1110, 64, 193, '#ffffff', 0.026, 70);

  drawBed(ctx, 110, 404);
  drawDesk(ctx, 670, 274);
  drawTapeDeck(ctx, 724, 382, state.flags.powerRestored, state.flags.tapeHeard);
  drawWardrobe(ctx, 986, 188, state.flags.mirrorTaken, time);
  drawBatikShirt(ctx, 922, 222);
  drawReceiptTin(ctx, 654, 510);
  drawTile(ctx, 474, 552, state.flags.tileGlint, state.flags.cassetteFound);

  ctx.fillStyle = '#1a2b2a';
  ctx.fillRect(380, 550, 74, 28);
  ctx.fillStyle = '#8d6a3b';
  ctx.beginPath();
  ctx.ellipse(417, 552, 38, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  if (state.flags.tileGlint) {
    ctx.save();
    ctx.globalAlpha = 0.32;
    polygon(ctx, [[598, 220], [622, 226], [560, 578], [510, 580]], 'rgba(240,176,83,0.3)');
    ctx.restore();
  }
  if (state.flags.powerRestored) {
    drawLampGlow(ctx, 760, 368, 150, 'rgba(230,170,75,0.13)', 'rgba(255,214,140,0.34)');
  }
  drawPuddle(ctx, 862, 630, 180, '#143638', '#d79c47');
  drawSteam(ctx, 420, 544, time, 'rgba(170,190,175,0.08)');
  paintTexture(ctx, 0, 0, 1280, 720, 205, '#ffffff', 0.018, 120);
}
