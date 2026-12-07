import { drawDoor, drawWallPlanks } from './houseParts.js';
import { drawLampGlow, drawLeaf, drawPuddle, drawSteam, drawWetFloor, fillRoundRect, paintTexture, polygon, roughLine } from '../paint.js';

function drawBananaTree(ctx, x, y, lensVisible, time) {
  ctx.strokeStyle = '#315a3f';
  ctx.lineWidth = 24;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 110, y + 420);
  ctx.quadraticCurveTo(x + 92, y + 230, x + 130, y + 76);
  ctx.stroke();
  ctx.strokeStyle = '#5b8a55';
  ctx.lineWidth = 3;
  for (let i = 0; i < 8; i += 1) roughLine(ctx, x + 104, y + 398 - i * 38, x + 126, y + 386 - i * 38, '#5b8a55', 2, 1, 300 + i);
  const sway = Math.sin(time * 0.8) * 0.04;
  const leaves = [
    [x + 126, y + 92, 180, 42, -0.35 + sway],
    [x + 116, y + 118, 170, 38, -0.92 + sway],
    [x + 130, y + 72, 150, 36, 0.18 + sway],
    [x + 110, y + 150, 150, 34, -1.34 + sway],
    [x + 138, y + 116, 156, 35, 0.7 + sway],
    [x + 98, y + 178, 128, 30, -1.78 + sway],
  ];
  leaves.forEach((leaf, index) => drawLeaf(ctx, ...leaf, index % 2 ? '#3e8752' : '#4d9a5d'));
  ctx.fillStyle = '#7e385d';
  ctx.beginPath();
  ctx.ellipse(x + 158, y + 210, 22, 46, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a45274';
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.ellipse(x + 154 + i * 3, y + 174 + i * 15, 18, 11, 0.32, 0, Math.PI * 2);
    ctx.fill();
  }
  if (lensVisible) {
    ctx.save();
    ctx.globalAlpha = 0.55 + Math.sin(time * 4.2) * 0.25;
    ctx.fillStyle = '#e54535';
    ctx.beginPath();
    ctx.arc(x + 169, y + 214, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawCart(ctx, x, y, state, time) {
  ctx.strokeStyle = '#1a2220';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(x + 54, y + 158, 28, 0, Math.PI * 2);
  ctx.arc(x + 226, y + 158, 28, 0, Math.PI * 2);
  ctx.stroke();
  polygon(ctx, [[x + 12, y + 54], [x + 248, y + 54], [x + 268, y + 134], [x, y + 134]], '#8f4c34', '#321e18', 3);
  ctx.fillStyle = '#b8643b';
  ctx.fillRect(x + 24, y + 76, 218, 44);
  ctx.fillStyle = '#e0bb69';
  ctx.font = '700 28px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('WEDANG', x + 134, y + 104);
  ctx.font = '700 16px Georgia, serif';
  ctx.fillText('MALAM', x + 134, y + 126);
  polygon(ctx, [[x + 6, y + 54], [x + 78, y], [x + 218, y], [x + 260, y + 54]], '#6f3d2f', '#241715', 3);
  ctx.strokeStyle = '#b98551';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i += 1) roughLine(ctx, x + 42 + i * 38, y + 8, x + 24 + i * 42, y + 52, '#b98551', 2, 1.5, 410 + i);

  ctx.strokeStyle = state.flags.cartOiled ? '#d3a24e' : '#5c4030';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x + 250, y + 92, 20, 0, Math.PI * 2);
  ctx.stroke();
  if (!state.flags.crankTaken) {
    ctx.strokeStyle = state.flags.cartOiled ? '#e0b75d' : '#704732';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(x + 250, y + 92);
    ctx.lineTo(x + 282, y + 72);
    ctx.lineTo(x + 292, y + 82);
    ctx.stroke();
  }

  if (!state.flags.clearLensTaken) {
    drawLampGlow(ctx, x + 116, y + 18, 85, 'rgba(220,132,52,0.2)', 'rgba(255,204,120,0.48)');
    ctx.fillStyle = '#d9e0d2';
    ctx.beginPath();
    ctx.arc(x + 116, y + 22, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#6f5635';
    ctx.lineWidth = 4;
    ctx.stroke();
  } else {
    ctx.strokeStyle = '#59422e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x + 116, y + 22, 15, 0, Math.PI * 2);
    ctx.stroke();
  }
  drawSteam(ctx, x + 72, y + 48, time, 'rgba(230,178,95,0.14)');
}

function drawCat(ctx, x, y, time) {
  const tail = Math.sin(time * 2.2) * 5;
  ctx.fillStyle = '#c97837';
  ctx.beginPath();
  ctx.ellipse(x + 54, y + 34, 48, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 96, y + 22, 18, 0, Math.PI * 2);
  ctx.fill();
  polygon(ctx, [[x + 86, y + 10], [x + 92, y - 4], [x + 98, y + 12]], '#c97837');
  polygon(ctx, [[x + 102, y + 10], [x + 110, y - 2], [x + 111, y + 15]], '#c97837');
  ctx.strokeStyle = '#c97837';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 12, y + 34);
  ctx.quadraticCurveTo(x - 22, y + 12 + tail, x - 8, y - 8 + tail);
  ctx.stroke();
  ctx.fillStyle = '#16120f';
  ctx.beginPath();
  ctx.arc(x + 102, y + 20, 2, 0, Math.PI * 2);
  ctx.fill();
}

function drawPipe(ctx, x, y, time) {
  ctx.fillStyle = '#59675e';
  ctx.fillRect(x + 18, y, 42, 468);
  ctx.fillStyle = '#728073';
  for (let yy = y + 28; yy < y + 450; yy += 64) ctx.fillRect(x + 12, yy, 54, 12);
  ctx.save();
  ctx.globalAlpha = 0.42;
  ctx.strokeStyle = '#b9d7d3';
  ctx.lineWidth = 3;
  const drip = (time * 120) % 450;
  ctx.beginPath();
  ctx.moveTo(x + 66, y + drip);
  ctx.lineTo(x + 66, y + drip + 46);
  ctx.stroke();
  ctx.restore();
}

function drawCrates(ctx, x, y, poleVisible) {
  fillRoundRect(ctx, x, y + 48, 116, 70, 3, '#5d422e', '#2b1d16', 2);
  fillRoundRect(ctx, x + 16, y, 110, 64, 3, '#6b4a31', '#2b1d16', 2);
  ctx.fillStyle = '#d2bd8b';
  ctx.font = '700 11px system-ui, sans-serif';
  ctx.fillText('TEA — HOLD', x + 28, y + 34);
  ctx.fillText('AT DAWN', x + 24, y + 84);
  if (poleVisible) {
    ctx.strokeStyle = '#a9c96f';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(x - 4, y + 112);
    ctx.lineTo(x + 142, y + 10);
    ctx.stroke();
  }
}

export function paintAlley(ctx, state, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, 720);
  sky.addColorStop(0, '#041820');
  sky.addColorStop(0.52, '#0b2928');
  sky.addColorStop(1, '#071a1b');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 720);

  drawWallPlanks(ctx, 350, 110, 858, 490, '#2b493e', 260);
  ctx.fillStyle = '#0a1c1e';
  ctx.fillRect(0, 0, 350, 720);
  drawDoor(ctx, 398, 268, 130, 314, '#4a332c', true, '');
  drawWindowLight(ctx, 432, 298);

  drawBananaTree(ctx, 70, 108, !state.flags.redLensTaken, time);
  drawPipe(ctx, 1076, 92, time);

  ctx.fillStyle = '#cfd0bd';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#cfd0bd';
  const strokes = [[560, 284, 560, 342], [586, 292, 586, 336], [646, 282, 646, 344], [676, 292, 676, 336], [706, 284, 706, 344]];
  strokes.forEach(([x1, y1, x2, y2]) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  });
  ctx.save();
  ctx.globalAlpha = 0.42;
  ctx.strokeStyle = '#e6e1c9';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(560, 380);
  ctx.quadraticCurveTo(610, 366, 660, 416);
  ctx.stroke();
  ctx.restore();

  drawWetFloor(ctx, 608, { shadow: '#102828', warm: '#cc833e' }, 113);
  drawCrates(ctx, 272, 452, !state.flags.bambooTaken);
  drawCart(ctx, 730, 380, state, time);
  drawCat(ctx, 516, 540, time);
  drawPuddle(ctx, 410, 632, 210, '#123234', '#cc833e');
  drawPuddle(ctx, 934, 628, 250, '#123234', '#cc833e');

  drawLampGlow(ctx, 846, 398, 190, 'rgba(213,123,48,0.18)', 'rgba(255,199,112,0.4)');
  paintTexture(ctx, 0, 0, 1280, 720, 300, '#ffffff', 0.017, 140);
}

function drawWindowLight(ctx, x, y) {
  ctx.fillStyle = '#e6a452';
  ctx.fillRect(x, y, 62, 62);
  ctx.strokeStyle = '#2b1c17';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x + 31, y);
  ctx.lineTo(x + 31, y + 62);
  ctx.moveTo(x, y + 31);
  ctx.lineTo(x + 62, y + 31);
  ctx.stroke();
}
