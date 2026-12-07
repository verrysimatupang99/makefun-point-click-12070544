import { drawDoor, drawShelf, drawWallPlanks, drawWindow } from './houseParts.js';
import { drawLampGlow, drawPaper, drawPuddle, drawSteam, drawWetFloor, fillRoundRect, paintTexture, polygon, roughLine } from '../paint.js';

function drawCabinet(ctx, x, y, fuseVisible) {
  fillRoundRect(ctx, x, y, 252, 194, 4, '#654233', '#241817', 3);
  ctx.fillStyle = '#744c37';
  ctx.fillRect(x + 12, y + 14, 108, 164);
  ctx.fillRect(x + 132, y + 14, 108, 164);
  ctx.fillStyle = '#d7a34e';
  ctx.beginPath();
  ctx.arc(x + 113, y + 98, 5, 0, Math.PI * 2);
  ctx.arc(x + 139, y + 98, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.globalAlpha = 0.22;
  ctx.fillStyle = '#190f0d';
  ctx.fillRect(x + 122, y + 12, 8, 170);
  ctx.restore();
  if (fuseVisible) {
    ctx.save();
    ctx.globalAlpha = 0.9;
    fillRoundRect(ctx, x + 88, y + 130, 54, 25, 8, '#e7d8b5', '#5a3925', 2);
    ctx.strokeStyle = '#a54835';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 95, y + 142);
    ctx.lineTo(x + 135, y + 142);
    ctx.stroke();
    ctx.restore();
  }
}

function drawSink(ctx, x, y, time) {
  polygon(ctx, [[x - 8, y + 72], [x + 142, y + 72], [x + 124, y + 150], [x + 8, y + 150]], '#829087', '#263633', 2);
  ctx.fillStyle = '#263d3e';
  ctx.beginPath();
  ctx.ellipse(x + 66, y + 86, 54, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#b78b4b';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 58, y + 68);
  ctx.lineTo(x + 58, y + 22);
  ctx.lineTo(x + 92, y + 22);
  ctx.stroke();
  ctx.fillStyle = '#b9d7d3';
  const dropY = y + 38 + ((time * 70) % 54);
  ctx.beginPath();
  ctx.ellipse(x + 92, dropY, 3, 6, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawRiceCooker(ctx, x, y, time) {
  ctx.fillStyle = '#312923';
  ctx.fillRect(x - 42, y + 80, 332, 22);
  fillRoundRect(ctx, x + 12, y + 28, 164, 96, 28, '#ded8c8', '#756c5d', 3);
  ctx.fillStyle = '#f0eadb';
  ctx.beginPath();
  ctx.ellipse(x + 94, y + 35, 80, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c75c3f';
  ctx.beginPath();
  ctx.arc(x + 168, y + 68, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1f2522';
  ctx.fillRect(x + 198, y + 52, 76, 14);
  drawSteam(ctx, x + 92, y + 16, time, 'rgba(231,229,197,0.3)');
}

function drawUtensils(ctx, x, y, poleHint) {
  ctx.fillStyle = '#593724';
  ctx.fillRect(x, y, 238, 14);
  ctx.strokeStyle = '#1d2826';
  ctx.lineWidth = 2;
  const xs = [28, 58, 88, 122, 154, 188, 216];
  xs.forEach((xx, index) => {
    ctx.beginPath();
    ctx.moveTo(x + xx, y + 14);
    ctx.lineTo(x + xx, y + 70 + (index % 2) * 16);
    ctx.stroke();
    ctx.fillStyle = index % 2 ? '#aab3a9' : '#c2c9ba';
    ctx.beginPath();
    ctx.ellipse(x + xx, y + 82 + (index % 2) * 14, index === 5 ? 8 : 10, index === 5 ? 22 : 15, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.strokeStyle = '#d6b15e';
  ctx.lineWidth = 4;
  for (let i = 0; i < 8; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x + 182 + i * 4, y + 22);
    ctx.lineTo(x + 174 + i * 4, y + 112);
    ctx.stroke();
  }
  if (poleHint) {
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = '#b7d47a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x + 12, y + 126);
    ctx.lineTo(x + 222, y + 108);
    ctx.stroke();
    ctx.restore();
  }
  drawPaper(ctx, x + 34, y + 98, 82, 52, -0.12, '#d9c89f');
}

function drawIcebox(ctx, x, y, oilVisible) {
  fillRoundRect(ctx, x, y, 154, 306, 9, '#a6b2a3', '#4a5850', 3);
  ctx.fillStyle = '#89978e';
  ctx.fillRect(x + 8, y + 112, 138, 5);
  ctx.fillStyle = '#d8ddd1';
  ctx.fillRect(x + 124, y + 26, 8, 68);
  ctx.fillRect(x + 124, y + 138, 8, 96);
  drawPaper(ctx, x + 20, y + 28, 54, 64, 0.08, '#e2cf9e');
  drawPaper(ctx, x + 82, y + 140, 48, 58, -0.08, '#d9c69d');
  ctx.fillStyle = '#4b8b75';
  ctx.beginPath();
  ctx.arc(x + 104, y + 66, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b94e40';
  ctx.beginPath();
  ctx.arc(x + 34, y + 204, 6, 0, Math.PI * 2);
  ctx.fill();
  if (oilVisible) {
    ctx.save();
    ctx.globalAlpha = 0.88;
    ctx.fillStyle = '#d8c789';
    ctx.fillRect(x + 58, y + 232, 25, 45);
    ctx.fillStyle = '#6b532f';
    ctx.fillRect(x + 63, y + 223, 15, 10);
    ctx.restore();
  }
}

function drawBrazier(ctx, x, y, time) {
  polygon(ctx, [[x + 10, y + 28], [x + 108, y + 28], [x + 96, y + 92], [x + 22, y + 92]], '#45352c', '#1e1715', 2);
  ctx.fillStyle = '#1b1715';
  ctx.beginPath();
  ctx.ellipse(x + 59, y + 30, 49, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 6; i += 1) {
    ctx.fillStyle = i % 2 ? '#d35d35' : '#211a17';
    ctx.beginPath();
    ctx.arc(x + 28 + i * 11, y + 28 + (i % 2) * 5, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  drawSteam(ctx, x + 55, y + 10, time, 'rgba(219,171,97,0.16)');
}

function drawGalonStand(ctx, x, y) {
  fillRoundRect(ctx, x + 14, y + 84, 72, 62, 4, '#513a2b', '#211713', 2);
  const water = ctx.createLinearGradient(x, y, x + 82, y + 92);
  water.addColorStop(0, '#6fb3c4');
  water.addColorStop(0.6, '#3d788e');
  water.addColorStop(1, '#245069');
  fillRoundRect(ctx, x + 6, y, 82, 94, 20, water, '#173844', 3);
  ctx.fillStyle = 'rgba(229,247,241,0.28)';
  ctx.fillRect(x + 20, y + 12, 13, 66);
  fillRoundRect(ctx, x + 34, y + 91, 26, 18, 3, '#d8c793', '#4d3926', 1.5);
  ctx.fillStyle = '#d5d0bd';
  for (let i = 0; i < 3; i += 1) ctx.fillRect(x + 22 + i * 18, y + 124, 12, 16);
}

function drawMortarPestle(ctx, x, y) {
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.beginPath();
  ctx.ellipse(x + 58, y + 68, 60, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  polygon(ctx, [[x + 10, y + 32], [x + 102, y + 32], [x + 88, y + 72], [x + 24, y + 72]], '#4c5249', '#202724', 2);
  ctx.fillStyle = '#2b302c';
  ctx.beginPath();
  ctx.ellipse(x + 56, y + 34, 46, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d39b35';
  ctx.beginPath();
  ctx.ellipse(x + 52, y + 33, 24, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d7c46f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x + 50, y + 32, 31, 0.15, Math.PI * 0.7);
  ctx.stroke();
  ctx.strokeStyle = '#666d62';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 76, y + 18);
  ctx.lineTo(x + 111, y - 8);
  ctx.stroke();
}

export function paintKitchen(ctx, state, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, 720);
  sky.addColorStop(0, '#071f20');
  sky.addColorStop(0.56, '#12352f');
  sky.addColorStop(1, '#081b1b');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 720);

  drawWallPlanks(ctx, 64, 112, 1152, 478, '#405f50', 120);
  ctx.fillStyle = '#152d2a';
  ctx.fillRect(64, 112, 1152, 22);
  drawWindow(ctx, 456, 152, 174, 104, false, false);

  ctx.save();
  ctx.globalAlpha = 0.92;
  polygon(ctx, [[8, 254], [116, 254], [116, 586], [8, 586]], '#0a1b1d', '#233b34', 3);
  ctx.restore();
  drawDoor(ctx, 1114, 246, 126, 332, '#3a2d2a', true, '');
  ctx.fillStyle = '#09191b';
  ctx.fillRect(1122, 256, 110, 312);
  drawWindow(ctx, 1138, 282, 72, 70, true, false);

  drawShelf(ctx, 426, 178, 270, 8, 5);
  drawShelf(ctx, 424, 252, 276, 7, 12);
  drawCabinet(ctx, 132, 132, !state.flags.fuseTaken);
  drawUtensils(ctx, 750, 124, !state.flags.bambooTaken);
  drawIcebox(ctx, 952, 252, !state.flags.oilTaken);
  drawGalonStand(ctx, 148, 386);
  drawMortarPestle(ctx, 738, 378);

  drawWetFloor(ctx, 592, { shadow: '#16312f', warm: '#e0a44d' }, 44);
  ctx.fillStyle = '#253b34';
  ctx.fillRect(84, 552, 1110, 38);
  paintTexture(ctx, 84, 552, 1110, 38, 99, '#ffffff', 0.03, 55);

  drawSink(ctx, 320, 332, time);
  drawRiceCooker(ctx, 468, 374, time);
  drawBrazier(ctx, 682, 466, time);

  ctx.fillStyle = '#3f2c22';
  ctx.fillRect(210, 506, 128, 24);
  polygon(ctx, [[218, 492], [330, 492], [342, 510], [206, 510]], '#654331', '#2a1b16', 2);
  ctx.fillStyle = '#101f1f';
  ctx.fillRect(228, 530, 92, 56);
  ctx.fillStyle = '#d99b4b';
  ctx.font = '700 12px system-ui, sans-serif';
  ctx.fillText('ROOMS', 244, 556);

  drawPuddle(ctx, 824, 620, 210, '#143638', '#e0a44d');
  drawLampGlow(ctx, 620, 178, 230, 'rgba(228,158,69,0.2)', 'rgba(255,217,143,0.58)');
  ctx.fillStyle = '#e9bd66';
  ctx.beginPath();
  ctx.arc(620, 176, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#172625';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(620, 134);
  ctx.lineTo(620, 168);
  ctx.stroke();

  if (state.flags.powerRestored) {
    drawLampGlow(ctx, 1138, 320, 120, 'rgba(230,155,67,0.14)', 'rgba(255,210,122,0.35)');
  }
  paintTexture(ctx, 0, 0, 1280, 720, 132, '#ffffff', 0.018, 120);
}
