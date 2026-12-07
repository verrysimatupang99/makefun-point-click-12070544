import { drawDoor, drawRoofTiles, drawWallPlanks } from './houseParts.js';
import {
  drawLampGlow,
  drawLeaf,
  drawLightShaft,
  drawPuddle,
  drawSteam,
  drawWetFloor,
  fillRoundRect,
  paintTexture,
  polygon,
  roughLine,
} from '../paint.js';

function drawDistantRoofs(ctx) {
  ctx.save();
  ctx.fillStyle = '#07171d';
  ctx.fillRect(0, 0, 1280, 130);
  polygon(ctx, [[344, 112], [474, 54], [612, 112]], '#0a2024');
  polygon(ctx, [[596, 116], [742, 48], [906, 116]], '#091d22');
  polygon(ctx, [[884, 116], [1048, 58], [1218, 116]], '#0b2225');
  drawRoofTiles(ctx, 360, 92, 820, 2, '#102c30');
  ctx.strokeStyle = 'rgba(107,151,148,0.18)';
  ctx.lineWidth = 2;
  for (const [x, y, h] of [[514, 54, 56], [823, 48, 68], [1114, 60, 50]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - h);
    ctx.moveTo(x - 14, y - h + 18);
    ctx.lineTo(x + 14, y - h + 8);
    ctx.moveTo(x - 10, y - h + 32);
    ctx.lineTo(x + 12, y - h + 24);
    ctx.stroke();
  }
  ctx.restore();
}

function drawWallStains(ctx) {
  ctx.save();
  const stains = [
    [388, 150, 60, 190, 0.12],
    [742, 130, 44, 250, 0.11],
    [980, 140, 78, 310, 0.10],
    [1138, 132, 34, 280, 0.13],
  ];
  for (const [x, y, w, h, alpha] of stains) {
    const drip = ctx.createLinearGradient(x, y, x, y + h);
    drip.addColorStop(0, `rgba(5,22,22,${alpha})`);
    drip.addColorStop(1, 'rgba(5,22,22,0)');
    ctx.fillStyle = drip;
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0.03, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 0.18;
  ctx.strokeStyle = '#79a393';
  ctx.lineWidth = 1.2;
  for (let x = 372; x < 1190; x += 54) {
    ctx.beginPath();
    ctx.moveTo(x, 130);
    ctx.lineTo(x - 5, 592);
    ctx.stroke();
  }
  ctx.restore();
}

function drawBananaTree(ctx, x, y, lensVisible, time) {
  ctx.save();
  ctx.strokeStyle = '#254735';
  ctx.lineWidth = 30;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 110, y + 424);
  ctx.quadraticCurveTo(x + 92, y + 236, x + 132, y + 72);
  ctx.stroke();
  ctx.strokeStyle = '#4f7f4e';
  ctx.lineWidth = 19;
  ctx.beginPath();
  ctx.moveTo(x + 113, y + 420);
  ctx.quadraticCurveTo(x + 98, y + 238, x + 134, y + 82);
  ctx.stroke();
  for (let i = 0; i < 9; i += 1) {
    roughLine(ctx, x + 101, y + 394 - i * 36, x + 130, y + 384 - i * 36, 'rgba(151,191,114,0.38)', 2, 1.4, 300 + i);
  }

  const sway = Math.sin(time * 0.8) * 0.045;
  const leaves = [
    [x + 126, y + 90, 190, 48, -0.35 + sway, '#4b9959'],
    [x + 116, y + 118, 176, 43, -0.92 + sway, '#3f8751'],
    [x + 132, y + 70, 156, 40, 0.18 + sway, '#58a766'],
    [x + 110, y + 150, 154, 38, -1.34 + sway, '#397c4a'],
    [x + 140, y + 116, 166, 40, 0.7 + sway, '#4b9559'],
    [x + 98, y + 180, 134, 34, -1.78 + sway, '#346f45'],
    [x + 146, y + 156, 142, 32, 0.18 + sway, '#3f8b50'],
  ];
  leaves.forEach(([lx, ly, len, wid, angle, color], index) => {
    drawLeaf(ctx, lx, ly, len, wid, angle, color, 'rgba(16,65,45,0.52)');
    ctx.save();
    ctx.globalAlpha = 0.28;
    drawLeaf(ctx, lx + 3, ly - 2, len * 0.86, wid * 0.48, angle, '#77bf74', 'rgba(213,239,176,0.12)');
    ctx.restore();
    if (index < 4) {
      ctx.save();
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = '#c9e6c7';
      ctx.beginPath();
      ctx.ellipse(lx + len * 0.56, ly - 3, 2.2, 1.2, angle, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });

  ctx.fillStyle = '#6f2f55';
  ctx.beginPath();
  ctx.ellipse(x + 158, y + 212, 23, 48, 0.1, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 6; i += 1) {
    ctx.fillStyle = i % 2 ? '#9c4c72' : '#b65c80';
    ctx.beginPath();
    ctx.ellipse(x + 154 + i * 3, y + 174 + i * 14, 19, 11, 0.32, 0, Math.PI * 2);
    ctx.fill();
  }
  if (lensVisible) {
    ctx.save();
    ctx.shadowColor = '#f04437';
    ctx.shadowBlur = 14;
    ctx.globalAlpha = 0.68 + Math.sin(time * 4.2) * 0.24;
    ctx.fillStyle = '#f04d3f';
    ctx.beginPath();
    ctx.arc(x + 169, y + 214, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function drawCart(ctx, x, y, state, time) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(x + 142, y + 174, 160, 25, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#111b1a';
  ctx.lineWidth = 7;
  for (const wx of [x + 54, x + 226]) {
    ctx.beginPath();
    ctx.arc(wx, y + 158, 29, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#34413c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(wx, y + 158, 15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#111b1a';
    ctx.lineWidth = 7;
  }

  polygon(ctx, [[x + 12, y + 54], [x + 248, y + 54], [x + 268, y + 134], [x, y + 134]], '#7f3f31', '#261817', 3);
  const side = ctx.createLinearGradient(x, y + 58, x, y + 134);
  side.addColorStop(0, '#c06a3f');
  side.addColorStop(0.55, '#9c4f35');
  side.addColorStop(1, '#5b2f29');
  ctx.fillStyle = side;
  ctx.fillRect(x + 22, y + 72, 222, 52);
  ctx.fillStyle = 'rgba(255,220,139,0.08)';
  ctx.fillRect(x + 24, y + 74, 216, 13);
  ctx.strokeStyle = 'rgba(55,28,22,0.5)';
  ctx.lineWidth = 1.5;
  for (let px = x + 42; px < x + 238; px += 34) roughLine(ctx, px, y + 74, px - 3, y + 123, 'rgba(55,28,22,0.32)', 1.2, 1, px);

  ctx.fillStyle = '#e4bd68';
  ctx.font = '700 28px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('WEDANG', x + 134, y + 103);
  ctx.font = '700 15px Georgia, serif';
  ctx.fillText('MALAM', x + 134, y + 124);
  ctx.font = '700 10px system-ui, sans-serif';
  ctx.fillStyle = '#efdca6';
  ctx.fillText('jahe · susu · panas', x + 134, y + 84);

  polygon(ctx, [[x + 6, y + 54], [x + 78, y], [x + 218, y], [x + 260, y + 54]], '#69382f', '#211515', 3);
  const awning = ctx.createLinearGradient(x, y, x, y + 58);
  awning.addColorStop(0, '#a65a42');
  awning.addColorStop(1, '#54302b');
  ctx.fillStyle = awning;
  ctx.beginPath();
  ctx.moveTo(x + 14, y + 51);
  ctx.lineTo(x + 82, y + 7);
  ctx.lineTo(x + 214, y + 7);
  ctx.lineTo(x + 252, y + 51);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#c99558';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i += 1) {
    roughLine(ctx, x + 54 + i * 34, y + 9, x + 30 + i * 39, y + 51, i % 2 ? '#c99558' : '#7c4538', 2, 1.4, 410 + i);
  }
  for (let i = 0; i < 7; i += 1) {
    ctx.fillStyle = i % 2 ? '#874936' : '#a45a3f';
    ctx.beginPath();
    ctx.arc(x + 30 + i * 34, y + 53, 16, 0, Math.PI, false);
    ctx.fill();
  }

  ctx.save();
  ctx.globalAlpha = 0.68;
  fillRoundRect(ctx, x + 72, y + 30, 92, 24, 4, 'rgba(32,31,25,0.44)', 'rgba(233,193,114,0.25)', 1);
  for (let i = 0; i < 4; i += 1) {
    ctx.fillStyle = '#d8c49a';
    ctx.beginPath();
    ctx.ellipse(x + 88 + i * 19, y + 45, 6, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.strokeStyle = state.flags.cartOiled ? '#d3a24e' : '#563b2f';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x + 250, y + 92, 20, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = state.flags.cartOiled ? '#f0c66b' : '#704732';
  ctx.lineWidth = 3;
  for (let i = 0; i < 8; i += 1) {
    const a = i * Math.PI / 4;
    ctx.beginPath();
    ctx.moveTo(x + 250 + Math.cos(a) * 11, y + 92 + Math.sin(a) * 11);
    ctx.lineTo(x + 250 + Math.cos(a) * 19, y + 92 + Math.sin(a) * 19);
    ctx.stroke();
  }
  if (!state.flags.crankTaken) {
    ctx.strokeStyle = state.flags.cartOiled ? '#e9bd62' : '#704732';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + 250, y + 92);
    ctx.lineTo(x + 282, y + 72);
    ctx.lineTo(x + 292, y + 82);
    ctx.stroke();
  }

  if (!state.flags.clearLensTaken) {
    drawLampGlow(ctx, x + 116, y + 20, 100, 'rgba(220,132,52,0.23)', 'rgba(255,211,132,0.56)');
    const glass = ctx.createRadialGradient(x + 111, y + 17, 2, x + 116, y + 22, 18);
    glass.addColorStop(0, '#fff4cf');
    glass.addColorStop(0.55, '#d9e0d2');
    glass.addColorStop(1, '#75836f');
    ctx.fillStyle = glass;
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
  drawSteam(ctx, x + 72, y + 48, time, 'rgba(230,178,95,0.18)');
  ctx.restore();
}

function drawCat(ctx, x, y, time) {
  const tail = Math.sin(time * 2.2) * 5;
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.24)';
  ctx.beginPath();
  ctx.ellipse(x + 60, y + 50, 62, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c97837';
  ctx.beginPath();
  ctx.ellipse(x + 54, y + 34, 48, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d98a45';
  ctx.beginPath();
  ctx.ellipse(x + 42, y + 29, 28, 14, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c97837';
  ctx.beginPath();
  ctx.arc(x + 96, y + 22, 18, 0, Math.PI * 2);
  ctx.fill();
  polygon(ctx, [[x + 86, y + 10], [x + 92, y - 4], [x + 98, y + 12]], '#c97837');
  polygon(ctx, [[x + 102, y + 10], [x + 110, y - 2], [x + 111, y + 15]], '#c97837');
  ctx.strokeStyle = '#a85527';
  ctx.lineWidth = 2;
  for (const sx of [34, 52, 70]) {
    ctx.beginPath();
    ctx.moveTo(x + sx, y + 17);
    ctx.lineTo(x + sx - 8, y + 34);
    ctx.stroke();
  }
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
  ctx.restore();
}

function drawPipe(ctx, x, y, time) {
  ctx.save();
  const pipeGradient = ctx.createLinearGradient(x, y, x + 68, y);
  pipeGradient.addColorStop(0, '#3e514c');
  pipeGradient.addColorStop(0.4, '#718075');
  pipeGradient.addColorStop(1, '#293b38');
  ctx.fillStyle = pipeGradient;
  ctx.fillRect(x + 18, y, 42, 468);
  ctx.fillStyle = '#202e2c';
  ctx.fillRect(x + 12, y, 8, 468);
  ctx.fillStyle = '#75857a';
  for (let yy = y + 28; yy < y + 450; yy += 64) ctx.fillRect(x + 12, yy, 54, 12);
  ctx.save();
  ctx.globalAlpha = 0.54;
  ctx.strokeStyle = '#c4e0dc';
  ctx.lineWidth = 3;
  const drip = (time * 120) % 450;
  ctx.beginPath();
  ctx.moveTo(x + 66, y + drip);
  ctx.lineTo(x + 66, y + drip + 46);
  ctx.stroke();
  ctx.globalAlpha = 0.28;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x + 52, y + ((drip + 170) % 450));
  ctx.lineTo(x + 52, y + ((drip + 170) % 450) + 34);
  ctx.stroke();
  ctx.restore();
  ctx.restore();
}

function drawCrates(ctx, x, y, poleVisible) {
  ctx.save();
  fillRoundRect(ctx, x, y + 48, 116, 70, 3, '#543b2d', '#251914', 2);
  fillRoundRect(ctx, x + 16, y, 110, 64, 3, '#694831', '#251914', 2);
  ctx.fillStyle = 'rgba(255,226,150,0.08)';
  ctx.fillRect(x + 8, y + 54, 100, 12);
  ctx.fillRect(x + 24, y + 6, 92, 11);
  ctx.strokeStyle = 'rgba(29,18,14,0.42)';
  ctx.lineWidth = 1.4;
  for (const yy of [y + 24, y + 72, y + 94]) {
    ctx.beginPath();
    ctx.moveTo(x + 8, yy);
    ctx.lineTo(x + 120, yy + 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#d2bd8b';
  ctx.font = '700 11px system-ui, sans-serif';
  ctx.fillText('TEH — TAHAN', x + 26, y + 34);
  ctx.fillText('SAMPAI SUBUH', x + 20, y + 84);
  if (poleVisible) {
    ctx.strokeStyle = '#a9c96f';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 4, y + 112);
    ctx.lineTo(x + 142, y + 10);
    ctx.stroke();
    ctx.strokeStyle = '#587d42';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 4; i += 1) {
      ctx.beginPath();
      ctx.moveTo(x + 22 + i * 30, y + 91 - i * 21);
      ctx.lineTo(x + 28 + i * 30, y + 96 - i * 21);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawChalkWall(ctx) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(229,224,199,0.4)';
  ctx.shadowBlur = 2;
  ctx.strokeStyle = '#d9d5bf';
  ctx.lineWidth = 7;
  const strokes = [
    [560, 284, 560, 342], [586, 292, 586, 336],
    [646, 282, 646, 344],
    [676, 292, 676, 336], [706, 284, 706, 344], [734, 291, 734, 337],
  ];
  strokes.forEach(([x1, y1, x2, y2], index) => {
    ctx.globalAlpha = index === 2 ? 0.9 : 0.82;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2 + (index % 2) * 3);
    ctx.stroke();
  });
  ctx.shadowBlur = 0;
  ctx.globalAlpha = 0.38;
  ctx.strokeStyle = '#ece5c9';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(558, 382);
  ctx.quadraticCurveTo(612, 364, 664, 418);
  ctx.stroke();
  ctx.globalAlpha = 0.64;
  ctx.fillStyle = '#d9d5bf';
  ctx.font = '700 13px system-ui, sans-serif';
  ctx.fillText('2  ·  1  ·  3', 580, 255);
  ctx.restore();
}

function drawWindowLight(ctx, x, y) {
  const glow = ctx.createLinearGradient(x, y, x + 62, y + 62);
  glow.addColorStop(0, '#ffd18a');
  glow.addColorStop(0.55, '#e6a452');
  glow.addColorStop(1, '#a94f31');
  ctx.fillStyle = glow;
  ctx.fillRect(x, y, 62, 62);
  ctx.strokeStyle = '#2b1c17';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x + 31, y);
  ctx.lineTo(x + 31, y + 62);
  ctx.moveTo(x, y + 31);
  ctx.lineTo(x + 62, y + 31);
  ctx.stroke();
  ctx.save();
  ctx.globalAlpha = 0.32;
  ctx.fillStyle = '#fff0bc';
  ctx.fillRect(x + 5, y + 5, 16, 52);
  ctx.restore();
}

function drawFloorReflections(ctx) {
  ctx.save();
  let gradient = ctx.createLinearGradient(0, 594, 0, 704);
  gradient.addColorStop(0, 'rgba(232,148,63,0.18)');
  gradient.addColorStop(1, 'rgba(232,148,63,0)');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.ellipse(858, 640, 176, 38, 0, 0, Math.PI * 2);
  ctx.fill();
  gradient = ctx.createLinearGradient(0, 594, 0, 692);
  gradient.addColorStop(0, 'rgba(222,151,70,0.13)');
  gradient.addColorStop(1, 'rgba(222,151,70,0)');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.ellipse(462, 636, 112, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawBackGate(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = 'rgba(3,13,15,0.5)';
  ctx.fillRect(x, y, 66, 354);
  ctx.strokeStyle = '#334b44';
  ctx.lineWidth = 5;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x + 12 + i * 20, y + 8);
    ctx.lineTo(x + 12 + i * 20, y + 344);
    ctx.stroke();
  }
  ctx.strokeStyle = '#a78042';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x + 32, y + 180, 17, 0.1, Math.PI * 1.75);
  ctx.stroke();
  ctx.strokeStyle = '#d6b36a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 54, y + 112);
  ctx.lineTo(x + 62, y + 126);
  ctx.stroke();
  ctx.restore();
}

function drawClayFootprints(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(203,177,129,0.24)';
  for (let i = 0; i < 8; i += 1) {
    const x = 620 + i * 23;
    const y = 591 + (i % 2) * 13;
    ctx.beginPath();
    ctx.ellipse(x, y, 9, 4, i % 2 ? 0.18 : -0.22, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function paintAlley(ctx, state, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, 720);
  sky.addColorStop(0, '#03141c');
  sky.addColorStop(0.42, '#0a292b');
  sky.addColorStop(1, '#071a1b');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 720);

  drawDistantRoofs(ctx);
  drawWallPlanks(ctx, 350, 110, 858, 490, '#2b4d40', 260);
  drawWallStains(ctx);
  ctx.fillStyle = '#081a1d';
  ctx.fillRect(0, 0, 350, 720);
  ctx.save();
  ctx.globalAlpha = 0.62;
  drawRoofTiles(ctx, 0, 88, 354, 2, '#102c30');
  ctx.restore();

  drawLightShaft(ctx, 846, 342, 76, 260, 250, 'rgba(239,164,75,0.13)', -36);
  drawDoor(ctx, 398, 268, 130, 314, '#4a332c', true, '');
  drawWindowLight(ctx, 432, 298);
  drawChalkWall(ctx);

  drawBananaTree(ctx, 70, 108, !state.flags.redLensTaken, time);
  drawPipe(ctx, 1076, 92, time);

  drawWetFloor(ctx, 608, { shadow: '#102828', warm: '#cc833e' }, 113);
  drawFloorReflections(ctx);
  drawCrates(ctx, 272, 452, !state.flags.bambooTaken);
  drawClayFootprints(ctx);
  drawBackGate(ctx, 1200, 224);
  drawCart(ctx, 730, 380, state, time);
  drawCat(ctx, 516, 540, time);
  drawPuddle(ctx, 410, 632, 210, '#123234', '#cc833e');
  drawPuddle(ctx, 934, 628, 250, '#123234', '#cc833e');

  drawLampGlow(ctx, 846, 398, 210, 'rgba(213,123,48,0.2)', 'rgba(255,199,112,0.42)');
  ctx.save();
  ctx.globalAlpha = 0.24;
  ctx.fillStyle = '#071214';
  ctx.fillRect(0, 0, 46, 720);
  ctx.restore();
  paintTexture(ctx, 0, 0, 1280, 720, 300, '#ffffff', 0.017, 140);
}
