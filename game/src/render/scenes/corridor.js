import { drawDoor, drawHangingWire, drawNumberedSlippers, drawWallPlanks } from './houseParts.js';
import { drawLampGlow, drawPaper, drawPuddle, drawWetFloor, fillRoundRect, paintTexture, polygon, roughLine } from '../paint.js';

function drawFuseBox(ctx, x, y, powered) {
  fillRoundRect(ctx, x, y, 128, 168, 6, '#5b6257', '#202b27', 3);
  fillRoundRect(ctx, x + 14, y + 18, 100, 96, 3, '#263832', '#101e1c', 2);
  ctx.strokeStyle = '#9c9b82';
  ctx.lineWidth = 3;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x + 28 + i * 28, y + 30);
    ctx.lineTo(x + 28 + i * 28, y + 96);
    ctx.stroke();
  }
  ctx.fillStyle = powered ? '#e8d7a5' : '#111b1a';
  ctx.beginPath();
  ctx.arc(x + 84, y + 62, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = powered ? '#75d092' : '#b74b3e';
  ctx.beginPath();
  ctx.arc(x + 102, y + 132, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1b2926';
  ctx.font = '700 10px system-ui, sans-serif';
  ctx.fillText('ROOMS + ROOF', x + 24, y + 142);
}

function drawNoticeBoard(ctx, x, y) {
  fillRoundRect(ctx, x, y, 188, 174, 4, '#66472e', '#2d1c15', 3);
  ctx.fillStyle = '#283d35';
  ctx.fillRect(x + 10, y + 10, 168, 154);
  drawPaper(ctx, x + 24, y + 24, 58, 70, -0.06, '#e0d0a8');
  drawPaper(ctx, x + 102, y + 28, 54, 62, 0.05, '#d5c094');
  drawPaper(ctx, x + 54, y + 102, 82, 42, 0.02, '#e7d8ae');
  ctx.fillStyle = '#b84539';
  for (const [px, py] of [[x + 26, y + 27], [x + 106, y + 31], [x + 61, y + 105], [x + 152, y + 55]]) {
    ctx.beginPath();
    ctx.arc(px, py, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawLaundry(ctx, x, y, wireMissing) {
  drawHangingWire(ctx, x, y + 14, x + 346, y + 2, 22);
  const shirts = [
    [x + 38, '#637f78'], [x + 118, '#b88b52'], [x + 198, '#4d6a73'], [x + 282, '#8e5843'],
  ];
  shirts.forEach(([sx, color], index) => {
    if (wireMissing && index === 1) return;
    ctx.strokeStyle = '#b9b6a1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sx + 20, y + 16);
    ctx.lineTo(sx + 20, y + 34);
    ctx.stroke();
    polygon(ctx, [[sx, y + 34], [sx + 42, y + 34], [sx + 52, y + 72], [sx + 36, y + 82], [sx + 34, y + 112], [sx + 8, y + 112], [sx + 6, y + 82], [sx - 10, y + 72]], color, '#172928', 1.5);
  });
  if (wireMissing) {
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = '#e0cf92';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x + 137, y + 18);
    ctx.quadraticCurveTo(x + 150, y + 36, x + 138, y + 54);
    ctx.stroke();
    ctx.restore();
  }
}

function drawTubeLight(ctx, x, y, powered, time) {
  ctx.strokeStyle = '#132221';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 40, y - 20);
  ctx.lineTo(x + 40, y);
  ctx.moveTo(x + 220, y - 20);
  ctx.lineTo(x + 220, y);
  ctx.stroke();
  const flicker = powered ? 0.92 : 0.54 + Math.sin(time * 12) * 0.22;
  fillRoundRect(ctx, x, y, 264, 28, 12, '#1e2e2d', '#0b1717', 2);
  ctx.save();
  ctx.globalAlpha = Math.max(0.18, flicker);
  fillRoundRect(ctx, x + 16, y + 7, 232, 13, 7, '#d9f0d8');
  ctx.restore();
  if (powered) drawLampGlow(ctx, x + 132, y + 26, 170, 'rgba(185,221,176,0.13)', 'rgba(230,255,211,0.26)');
}

function drawCalendar(ctx, x, y) {
  drawPaper(ctx, x, y, 108, 154, 0.03, '#e3d3a8');
  ctx.fillStyle = '#5b2c28';
  ctx.font = '700 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('JUNE', x + 54, y + 24);
  ctx.strokeStyle = '#365d96';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x + 56, y + 82, 21, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#263b36';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 20, y + 118);
  ctx.lineTo(x + 88, y + 112);
  ctx.stroke();
}

function drawElectricMeter(ctx, x, y, time) {
  fillRoundRect(ctx, x, y, 44, 104, 4, '#6f786f', '#182825', 2);
  fillRoundRect(ctx, x + 7, y + 10, 30, 27, 3, '#172522', '#0b1514', 1.5);
  ctx.fillStyle = '#a9e1c2';
  ctx.font = '700 9px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('13', x + 22, y + 28);
  ctx.strokeStyle = '#b98c46';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(x + 22, y + 62, 11 + Math.sin(time * 3) * 1.5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#d9cba2';
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x + 9 + i * 7, y + 88);
    ctx.lineTo(x + 15 + i * 7, y + 82);
    ctx.stroke();
  }
}

function drawWetFootprints(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(177,205,188,0.18)';
  for (let i = 0; i < 7; i += 1) {
    const x = 532 + i * 28;
    const y = 570 + (i % 2) * 13;
    ctx.beginPath();
    ctx.ellipse(x, y, 10, 4.5, i % 2 ? 0.24 : -0.18, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function paintCorridor(ctx, state, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, 720);
  sky.addColorStop(0, '#061a21');
  sky.addColorStop(0.5, '#102f32');
  sky.addColorStop(1, '#071b1d');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 720);

  drawWallPlanks(ctx, 70, 112, 1140, 478, '#2e5050', 160);
  ctx.fillStyle = '#102b2c';
  ctx.fillRect(70, 112, 1140, 20);

  ctx.fillStyle = '#0b1d1f';
  polygon(ctx, [[10, 528], [212, 528], [164, 668], [10, 668]], '#0b1d1f', '#284540', 3);
  ctx.fillStyle = '#1d3835';
  for (let i = 0; i < 6; i += 1) ctx.fillRect(34, 540 + i * 20, 142 - i * 15, 8);
  ctx.fillStyle = '#d5a44e';
  ctx.font = '700 12px system-ui, sans-serif';
  ctx.fillText('KITCHEN', 46, 534);

  drawFuseBox(ctx, 124, 232, state.flags.powerRestored);
  drawElectricMeter(ctx, 260, 236, time);
  drawNoticeBoard(ctx, 314, 204);
  drawLaundry(ctx, 424, 122, !state.flags.wireTaken);
  drawTubeLight(ctx, 500, 82, state.flags.powerRestored, time);
  drawCalendar(ctx, 796, 212);
  drawDoor(ctx, 8, 270, 86, 256, '#3e302c', false, '');
  drawDoor(ctx, 584, 218, 166, 356, '#4b332e', true, '13');
  drawDoor(ctx, 1076, 212, 136, 362, '#3e3130', false, '');
  ctx.fillStyle = '#1b2524';
  ctx.fillRect(1144, 258, 18, 60);
  ctx.fillStyle = '#ce9c4a';
  ctx.font = '700 10px system-ui, sans-serif';
  ctx.fillText('ROOF', 1141, 202);

  drawWetFloor(ctx, 596, { shadow: '#102b30', warm: '#d9ad62' }, 72);
  ctx.fillStyle = '#1e3938';
  ctx.fillRect(84, 558, 1110, 36);
  paintTexture(ctx, 84, 558, 1110, 36, 121, '#ffffff', 0.028, 55);
  drawNumberedSlippers(ctx, 750, 536);
  drawWetFootprints(ctx);
  drawPuddle(ctx, 986, 624, 230, '#133437', '#d9ad62');

  ctx.save();
  ctx.globalAlpha = 0.32;
  ctx.strokeStyle = '#0b1819';
  ctx.lineWidth = 7;
  for (const x of [252, 548, 930, 1048]) {
    roughLine(ctx, x, 132, x - 10, 588, 'rgba(6,18,19,0.5)', 4, 2, x);
  }
  ctx.restore();

  if (!state.flags.powerRestored) {
    ctx.save();
    ctx.globalAlpha = 0.18 + Math.sin(time * 9) * 0.08;
    ctx.fillStyle = '#02090a';
    ctx.fillRect(0, 0, 1280, 720);
    ctx.restore();
  } else {
    drawLampGlow(ctx, 650, 108, 260, 'rgba(207,227,181,0.11)', 'rgba(240,255,210,0.3)');
  }
  paintTexture(ctx, 0, 0, 1280, 720, 166, '#ffffff', 0.016, 120);
}
