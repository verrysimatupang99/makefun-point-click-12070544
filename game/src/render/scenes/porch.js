import { drawDoor, drawRoofTiles, drawWallPlanks, drawWindow } from './houseParts.js';
import { drawLampGlow, drawLeaf, drawPaper, drawPuddle, drawSteam, drawWetFloor, fillRoundRect, paintTexture, polygon, roughLine } from '../paint.js';

function drawJasmine(ctx, x, y, threadVisible) {
  ctx.fillStyle = '#2d3b2d';
  ctx.fillRect(x + 20, y + 92, 112, 58);
  polygon(ctx, [[x + 10, y + 92], [x + 142, y + 92], [x + 126, y + 152], [x + 26, y + 152]], '#5b3f2f', '#271c18', 2);
  ctx.strokeStyle = '#244f37';
  ctx.lineWidth = 5;
  for (let i = 0; i < 9; i += 1) {
    const sx = x + 38 + i * 10;
    roughLine(ctx, sx, y + 94, sx + (i % 2 ? 16 : -12), y + 30 + (i % 3) * 10, '#2c6946', 3, 2, 200 + i);
  }
  for (let i = 0; i < 18; i += 1) {
    drawLeaf(ctx, x + 38 + (i % 6) * 17, y + 44 + Math.floor(i / 6) * 18, 28, 9, (i % 5) * 0.6 - 1.2, '#3d8655');
  }
  ctx.fillStyle = '#e9e5c8';
  for (let i = 0; i < 13; i += 1) {
    const px = x + 38 + (i * 19) % 92;
    const py = y + 30 + (i * 13) % 54;
    ctx.beginPath();
    ctx.arc(px, py, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  if (threadVisible) {
    ctx.strokeStyle = '#d84b42';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 86, y + 54);
    ctx.bezierCurveTo(x + 112, y + 62, x + 96, y + 84, x + 122, y + 92);
    ctx.stroke();
  }
}

function drawMotorbike(ctx, x, y) {
  ctx.save();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#182222';
  ctx.fillStyle = '#101918';
  ctx.beginPath();
  ctx.arc(x + 34, y + 92, 32, 0, Math.PI * 2);
  ctx.arc(x + 170, y + 92, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#7c3e2f';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x + 50, y + 82);
  ctx.lineTo(x + 92, y + 42);
  ctx.lineTo(x + 132, y + 82);
  ctx.lineTo(x + 78, y + 82);
  ctx.stroke();
  polygon(ctx, [[x + 84, y + 36], [x + 136, y + 42], [x + 124, y + 62], [x + 74, y + 58]], '#a74f35', '#381e19', 2);
  ctx.strokeStyle = '#1c2727';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x + 132, y + 50);
  ctx.lineTo(x + 166, y + 28);
  ctx.lineTo(x + 186, y + 34);
  ctx.stroke();
  ctx.fillStyle = '#e4a84e';
  ctx.beginPath();
  ctx.arc(x + 186, y + 38, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(174,205,184,0.28)';
  ctx.fillRect(x + 24, y + 118, 28, 5);
  ctx.fillRect(x + 160, y + 118, 28, 5);
  ctx.restore();
}

function drawBench(ctx, x, y) {
  ctx.strokeStyle = '#422c22';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x + 22, y + 48);
  ctx.lineTo(x + 12, y + 94);
  ctx.moveTo(x + 160, y + 48);
  ctx.lineTo(x + 176, y + 94);
  ctx.stroke();
  fillRoundRect(ctx, x, y, 186, 48, 6, '#684630', '#2d1d18', 2);
  ctx.strokeStyle = 'rgba(222,173,91,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x + 12 + i * 24, y + 5);
    ctx.lineTo(x + 32 + i * 21, y + 44);
    ctx.stroke();
  }
  ctx.save();
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = '#071717';
  ctx.beginPath();
  ctx.ellipse(x + 92, y + 18, 58, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#777b6a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x + 152, y - 2, 13, 0.3, Math.PI * 1.8);
  ctx.stroke();
}

function drawKwhMeter(ctx, x, y) {
  fillRoundRect(ctx, x, y, 62, 118, 5, '#6f7a70', '#1a2926', 3);
  fillRoundRect(ctx, x + 9, y + 13, 44, 30, 3, '#182724', '#0c1716', 2);
  ctx.fillStyle = '#a9e1c2';
  ctx.font = '700 13px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('03.2', x + 31, y + 34);
  ctx.strokeStyle = '#2f403a';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x + 12, y + 58 + i * 14);
    ctx.lineTo(x + 50, y + 58 + i * 14);
    ctx.stroke();
  }
  drawPaper(ctx, x + 15, y + 82, 34, 28, 0.08, '#d8c99f');
}

function drawFrontGate(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = 'rgba(4,15,17,0.42)';
  ctx.fillRect(x, y, 78, 342);
  ctx.strokeStyle = '#314943';
  ctx.lineWidth = 5;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x + 12 + i * 18, y + 8);
    ctx.lineTo(x + 12 + i * 18, y + 334);
    ctx.stroke();
  }
  ctx.strokeStyle = '#60776b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 2, y + 96);
  ctx.lineTo(x + 76, y + 88);
  ctx.moveTo(x + 2, y + 206);
  ctx.lineTo(x + 76, y + 198);
  ctx.stroke();
  ctx.strokeStyle = '#a78042';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x + 38, y + 185, 16, 0.2, Math.PI * 1.7);
  ctx.stroke();
  fillRoundRect(ctx, x + 27, y + 184, 25, 32, 4, '#b4863e', '#352319', 2);
  ctx.restore();
}

export function paintPorch(ctx, state, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, 720);
  sky.addColorStop(0, '#04171e');
  sky.addColorStop(0.5, '#0a282b');
  sky.addColorStop(1, '#071b1c');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 720);

  ctx.fillStyle = '#071819';
  for (let i = 0; i < 9; i += 1) {
    const bx = i * 150 - 30;
    const bh = 120 + (i % 3) * 38;
    ctx.fillRect(bx, 178 - bh, 118, bh);
    if (i % 2 === 0) {
      ctx.fillStyle = 'rgba(214,151,66,0.18)';
      ctx.fillRect(bx + 24, 142 - bh, 18, 28);
      ctx.fillRect(bx + 70, 154 - bh, 18, 22);
      ctx.fillStyle = '#071819';
    }
  }

  drawRoofTiles(ctx, 56, 104, 1150, 4);
  drawWallPlanks(ctx, 84, 158, 1112, 430, '#315448', 71);
  ctx.fillStyle = '#102726';
  ctx.fillRect(84, 570, 1112, 18);

  ctx.fillStyle = '#1b3330';
  ctx.fillRect(74, 150, 22, 444);
  ctx.fillRect(1184, 150, 22, 444);
  ctx.fillStyle = '#5d4432';
  ctx.fillRect(90, 146, 1100, 18);

  drawWindow(ctx, 220, 236, 118, 112, true, false);
  drawWindow(ctx, 790, 238, 112, 108, false, false);
  drawDoor(ctx, 594, 232, 150, 338, '#55362d', true, '');
  drawPaper(ctx, 500, 226, 92, 140, -0.035, '#d9c69d');
  drawKwhMeter(ctx, 430, 210);
  ctx.fillStyle = '#5a2d25';
  ctx.font = '700 12px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('SEALED', 546, 262);
  ctx.fillText('SURVEY', 546, 278);

  ctx.strokeStyle = '#171f1f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(126, 284);
  ctx.lineTo(126, 458);
  ctx.stroke();
  ctx.fillStyle = '#e6c47b';
  for (let i = 0; i < 3; i += 1) ctx.fillRect(118, 328 + i * 42, 18, 4);
  ctx.fillStyle = '#c8dfe0';
  ctx.fillRect(119, 308, 15, 42);

  drawWetFloor(ctx, 585, { shadow: '#102b2c', warm: '#d99a43' }, 17);
  drawBench(ctx, 262, 458);
  drawMotorbike(ctx, 742, 418);
  drawJasmine(ctx, 1006, 398, !state.flags.threadTaken);
  drawFrontGate(ctx, 1176, 232);

  ctx.fillStyle = '#101b1b';
  fillRoundRect(ctx, 48, 548, 206, 54, 8, '#101b1b', '#071112', 2);
  ctx.strokeStyle = '#2e4541';
  ctx.lineWidth = 3;
  for (let i = 0; i < 6; i += 1) {
    ctx.beginPath();
    ctx.moveTo(66 + i * 30, 552);
    ctx.lineTo(58 + i * 30, 598);
    ctx.stroke();
  }
  if (!state.flags.keyRecovered) {
    ctx.save();
    ctx.globalAlpha = 0.55 + Math.sin(time * 4) * 0.3;
    ctx.fillStyle = '#ffd875';
    ctx.beginPath();
    ctx.arc(156, 577, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawPuddle(ctx, 470, 616, 190, '#123437', '#d7954c');
  drawPuddle(ctx, 944, 620, 250, '#123437', '#d7954c');
  drawSteam(ctx, 358, 456, time, 'rgba(190,190,160,0.13)');

  drawLampGlow(ctx, 640, 216, 210, 'rgba(220,143,55,0.22)', 'rgba(255,211,127,0.62)');
  ctx.fillStyle = '#e2a64e';
  ctx.beginPath();
  ctx.arc(640, 214, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1b2726';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(640, 164);
  ctx.lineTo(640, 205);
  ctx.stroke();

  paintTexture(ctx, 0, 0, 1280, 720, 91, '#ffffff', 0.018, 130);
}
