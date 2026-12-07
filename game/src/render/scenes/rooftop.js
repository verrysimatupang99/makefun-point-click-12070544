import { drawHangingWire } from './houseParts.js';
import { drawLampGlow, drawPaper, drawPuddle, drawWetFloor, fillRoundRect, paintTexture, polygon, roughLine } from '../paint.js';

function drawCity(ctx) {
  ctx.fillStyle = '#07161d';
  for (let i = 0; i < 14; i += 1) {
    const x = i * 98 - 20;
    const h = 72 + (i % 4) * 24;
    ctx.fillRect(x, 470 - h, 82, h);
    ctx.fillStyle = 'rgba(220,149,63,0.22)';
    for (let w = 0; w < 3; w += 1) {
      if ((i + w) % 2 === 0) ctx.fillRect(x + 14 + w * 20, 486 - h, 10, 18);
    }
    ctx.fillStyle = '#07161d';
  }
  ctx.save();
  ctx.globalAlpha = 0.36;
  ctx.fillStyle = '#d99242';
  ctx.fillRect(1128, 420, 22, 8);
  ctx.fillRect(1160, 426, 36, 8);
  ctx.restore();
}

function drawTank(ctx, x, y) {
  ctx.fillStyle = '#263c40';
  ctx.fillRect(x + 34, y + 284, 18, 74);
  ctx.fillRect(x + 190, y + 284, 18, 74);
  fillRoundRect(ctx, x, y + 70, 258, 236, 30, '#52665f', '#1a2d2c', 4);
  const gradient = ctx.createLinearGradient(x, y + 70, x + 258, y + 306);
  gradient.addColorStop(0, '#688077');
  gradient.addColorStop(0.45, '#405750');
  gradient.addColorStop(1, '#263c40');
  ctx.fillStyle = gradient;
  ctx.fillRect(x + 10, y + 82, 238, 210);
  ctx.fillStyle = '#6f8378';
  ctx.beginPath();
  ctx.ellipse(x + 129, y + 82, 119, 32, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1d3030';
  ctx.lineWidth = 3;
  for (let yy = y + 128; yy < y + 286; yy += 42) {
    ctx.beginPath();
    ctx.moveTo(x + 14, yy);
    ctx.lineTo(x + 244, yy);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(230,220,180,0.32)';
  ctx.font = '700 25px Georgia, serif';
  ctx.fillText('13', x + 30, y + 250);
  ctx.font = '700 18px Georgia, serif';
  ctx.fillText('TANDON', x + 26, y + 274);
}

function drawAntenna(ctx, x, y, time) {
  ctx.strokeStyle = '#1a292d';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 55, y + 360);
  ctx.lineTo(x + 55, y + 10);
  ctx.stroke();
  ctx.strokeStyle = '#87948a';
  ctx.lineWidth = 3;
  for (let i = 0; i < 7; i += 1) {
    const yy = y + 28 + i * 26;
    const span = 70 - i * 6;
    ctx.beginPath();
    ctx.moveTo(x + 55 - span / 2, yy);
    ctx.lineTo(x + 55 + span / 2, yy);
    ctx.stroke();
  }
  const tremble = Math.sin(time * 8) * 1.4;
  ctx.strokeStyle = '#8ca59f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 55, y + 28);
  ctx.quadraticCurveTo(x + 190 + tremble, y + 170, x + 296, y + 322);
  ctx.stroke();
  ctx.fillStyle = '#c04438';
  ctx.beginPath();
  ctx.arc(x + 55, y + 10, 7, 0, Math.PI * 2);
  ctx.fill();
}

function drawPulley(ctx, x, y, crankInstalled) {
  drawHangingWire(ctx, x, y + 12, x + 360, y + 6, 20);
  ctx.strokeStyle = '#c1b586';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 72, y + 30);
  ctx.lineTo(x + 72, y + 146);
  ctx.stroke();
  ctx.fillStyle = '#2b3d3c';
  ctx.beginPath();
  ctx.arc(x + 72, y + 30, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#a48a55';
  ctx.lineWidth = 4;
  ctx.stroke();
  if (crankInstalled) {
    ctx.strokeStyle = '#e0b75d';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x + 96, y + 142);
    ctx.lineTo(x + 126, y + 166);
    ctx.stroke();
  }
}

function drawWinch(ctx, x, y, installed) {
  polygon(ctx, [[x + 10, y + 102], [x + 122, y + 102], [x + 108, y + 132], [x + 24, y + 132]], '#263938', '#122121', 2);
  fillRoundRect(ctx, x + 18, y + 24, 96, 82, 8, '#50605a', '#1b2b2a', 3);
  ctx.fillStyle = '#253737';
  ctx.beginPath();
  ctx.arc(x + 66, y + 65, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = installed ? '#e3b757' : '#7a533e';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x + 66, y + 65, 19, 0, Math.PI * 2);
  ctx.stroke();
  if (installed) {
    ctx.beginPath();
    ctx.moveTo(x + 66, y + 65);
    ctx.lineTo(x + 112, y + 36);
    ctx.lineTo(x + 124, y + 48);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#142221';
    ctx.beginPath();
    ctx.arc(x + 66, y + 65, 9, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawLantern(ctx, x, y, state, time) {
  const raised = state.flags.endingReached;
  const mastTop = raised ? y - 86 : y;
  ctx.strokeStyle = '#1c2d2d';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x + 58, mastTop - 20);
  ctx.lineTo(x + 58, y + 190);
  ctx.stroke();
  ctx.strokeStyle = '#b99a58';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 22, mastTop + 18);
  ctx.lineTo(x + 94, mastTop + 18);
  ctx.stroke();

  const glow = raised ? 0.9 : state.flags.redLensInstalled || state.flags.clearLensInstalled ? 0.32 : 0.12;
  if (raised) drawLampGlow(ctx, x + 58, mastTop + 74, 210, 'rgba(216,74,54,0.22)', 'rgba(255,205,115,0.55)');
  polygon(ctx, [[x + 22, mastTop + 32], [x + 94, mastTop + 32], [x + 104, mastTop + 126], [x + 12, mastTop + 126]], 'rgba(29,45,43,0.92)', '#c49a54', 3);
  const panels = state.signalPanels;
  for (let i = 0; i < 3; i += 1) {
    const px = x + 22 + i * 25;
    const mode = panels[i] ?? 'dark';
    let fill = '#111d1d';
    if (mode === 'red') fill = '#9d2527';
    if (mode === 'clear') fill = '#c7ddd0';
    if (!state.flags.redLensInstalled && mode === 'red') fill = '#391d20';
    if (!state.flags.clearLensInstalled && mode === 'clear') fill = '#35413d';
    ctx.save();
    ctx.globalAlpha = mode === 'dark' ? 0.82 : glow;
    ctx.fillStyle = fill;
    ctx.fillRect(px, mastTop + 50, 20, 56);
    ctx.restore();
    ctx.strokeStyle = '#c49a54';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(px, mastTop + 50, 20, 56);
  }
  if (state.flags.threadBound) {
    ctx.strokeStyle = '#d94d43';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x + 16, mastTop + 120);
    ctx.lineTo(x + 42, mastTop + 34);
    ctx.moveTo(x + 22, mastTop + 124);
    ctx.lineTo(x + 52, mastTop + 34);
    ctx.stroke();
  }
  if (!raised) {
    ctx.save();
    ctx.globalAlpha = 0.38 + Math.sin(time * 3) * 0.08;
    ctx.strokeStyle = '#ffd985';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(x + 12, mastTop + 32, 92, 94);
    ctx.restore();
  }
}

function drawTarp(ctx, x, y) {
  polygon(ctx, [[x, y + 34], [x + 48, y], [x + 142, y + 10], [x + 174, y + 54], [x + 118, y + 76], [x + 28, y + 68]], '#46584e', '#1a2b28', 2);
  ctx.strokeStyle = 'rgba(219,205,155,0.28)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i += 1) roughLine(ctx, x + 20 + i * 26, y + 18, x + 34 + i * 24, y + 62, 'rgba(219,205,155,0.24)', 1.5, 1, 500 + i);
}

function drawDrainageSpout(ctx, x, y, time) {
  fillRoundRect(ctx, x + 18, y + 20, 70, 38, 8, '#4c625d', '#172a29', 3);
  ctx.fillStyle = '#263e3c';
  ctx.fillRect(x + 68, y + 34, 54, 20);
  ctx.strokeStyle = '#d94d43';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(x + 34, y + 29, 10, 0.2, Math.PI * 1.8);
  ctx.stroke();
  ctx.save();
  ctx.globalAlpha = 0.48;
  ctx.strokeStyle = '#b9ddd7';
  ctx.lineWidth = 4;
  const len = 28 + (time * 40) % 22;
  ctx.beginPath();
  ctx.moveTo(x + 114, y + 45);
  ctx.lineTo(x + 128, y + 45 + len);
  ctx.stroke();
  ctx.restore();
}

function drawPigeonNest(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = '#6c5a3d';
  ctx.lineWidth = 3;
  for (let i = 0; i < 11; i += 1) {
    const a = i * 0.57;
    ctx.beginPath();
    ctx.moveTo(x + 36 + Math.cos(a) * 28, y + 38 + Math.sin(a) * 12);
    ctx.lineTo(x + 36 + Math.cos(a + 0.7) * 32, y + 38 + Math.sin(a + 0.7) * 15);
    ctx.stroke();
  }
  ctx.fillStyle = '#2a302b';
  ctx.beginPath();
  ctx.ellipse(x + 36, y + 38, 31, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c79b48';
  ctx.beginPath();
  ctx.arc(x + 58, y + 34, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function paintRooftop(ctx, state, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, 720);
  sky.addColorStop(0, '#061927');
  sky.addColorStop(0.5, '#0b2934');
  sky.addColorStop(1, '#081c21');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 720);

  ctx.fillStyle = '#d7e1ce';
  ctx.globalAlpha = 0.16;
  ctx.beginPath();
  ctx.arc(1120, 92, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  drawCity(ctx);
  ctx.fillStyle = '#183238';
  ctx.fillRect(0, 470, 1280, 250);
  paintTexture(ctx, 0, 470, 1280, 160, 340, '#ffffff', 0.025, 90);
  ctx.fillStyle = '#0d2227';
  ctx.fillRect(0, 560, 1280, 32);
  ctx.fillStyle = '#253f42';
  ctx.fillRect(0, 520, 1280, 42);
  for (let x = 0; x < 1280; x += 86) ctx.fillRect(x, 512, 18, 62);

  drawTank(ctx, 86, 188);
  drawAntenna(ctx, 932, 114, time);
  drawPulley(ctx, 402, 124, state.flags.winchCranked);
  drawWetFloor(ctx, 600, { shadow: '#102c33', warm: '#dda44e' }, 142);
  drawTarp(ctx, 166, 500);
  drawDrainageSpout(ctx, 30, 486, time);
  drawPigeonNest(ctx, 1026, 432);
  drawWinch(ctx, 594, 382, state.flags.winchCranked);
  drawLantern(ctx, 714, 238, state, time);

  polygon(ctx, [[1092, 238], [1224, 238], [1224, 578], [1092, 578]], '#13292e', '#274449', 3);
  ctx.fillStyle = '#08191d';
  ctx.fillRect(1110, 264, 96, 296);
  ctx.fillStyle = '#213c40';
  for (let i = 0; i < 6; i += 1) ctx.fillRect(1114, 286 + i * 44, 88, 8);
  ctx.fillStyle = '#d7a34e';
  ctx.font = '700 11px system-ui, sans-serif';
  ctx.fillText('DOWN', 1130, 258);

  drawPuddle(ctx, 398, 626, 250, '#153940', '#dda44e');
  drawPuddle(ctx, 858, 632, 250, '#153940', '#dda44e');
  if (state.flags.endingReached) {
    drawLampGlow(ctx, 772, 222, 340, 'rgba(205,67,55,0.17)', 'rgba(255,205,118,0.36)');
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = '#e7b857';
    ctx.lineWidth = 2;
    for (let i = 0; i < 8; i += 1) {
      ctx.beginPath();
      ctx.moveTo(770, 260);
      ctx.lineTo(640 + i * 28, 470 + (i % 2) * 18);
      ctx.stroke();
    }
    ctx.restore();
  }
  paintTexture(ctx, 0, 0, 1280, 720, 360, '#ffffff', 0.017, 140);
}
