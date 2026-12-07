import { fillRoundRect, paintTexture, polygon, rng, roughLine } from '../paint.js';

export function drawRoofTiles(ctx, x, y, w, rows = 3, color = '#173337') {
  ctx.save();
  for (let row = 0; row < rows; row += 1) {
    const yy = y + row * 22;
    for (let xx = x - (row % 2) * 18; xx < x + w; xx += 36) {
      ctx.fillStyle = row % 2 ? '#1e3d40' : color;
      ctx.beginPath();
      ctx.moveTo(xx, yy + 18);
      ctx.quadraticCurveTo(xx + 18, yy - 9, xx + 36, yy + 18);
      ctx.lineTo(xx + 36, yy + 24);
      ctx.lineTo(xx, yy + 24);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(7,24,27,0.5)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawWindow(ctx, x, y, w, h, lit = true, bars = false) {
  fillRoundRect(ctx, x - 6, y - 6, w + 12, h + 12, 4, '#1a302d', '#0a1b1b', 2);
  const gradient = ctx.createLinearGradient(x, y, x + w, y + h);
  if (lit) {
    gradient.addColorStop(0, '#f0b85e');
    gradient.addColorStop(0.55, '#b86a35');
    gradient.addColorStop(1, '#452b21');
  } else {
    gradient.addColorStop(0, '#0b2025');
    gradient.addColorStop(1, '#183a3e');
  }
  ctx.fillStyle = gradient;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(20,31,27,0.86)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2);
  ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
  if (bars) {
    ctx.strokeStyle = '#111c1c';
    ctx.lineWidth = 7;
    for (let i = 1; i < 5; i += 1) {
      const bx = x + (w / 5) * i;
      ctx.beginPath();
      ctx.moveTo(bx, y - 4);
      ctx.lineTo(bx, y + h + 4);
      ctx.stroke();
    }
  }
  ctx.save();
  ctx.globalAlpha = lit ? 0.28 : 0.14;
  ctx.fillStyle = '#fff0c2';
  ctx.fillRect(x + 6, y + 6, w * 0.23, h - 12);
  ctx.restore();
}

export function drawDoor(ctx, x, y, w, h, color = '#4c332b', litEdge = true, number = '') {
  fillRoundRect(ctx, x - 8, y - 8, w + 16, h + 14, 4, '#1a2927', '#0b1818', 2);
  const gradient = ctx.createLinearGradient(x, y, x + w, y + h);
  gradient.addColorStop(0, color);
  gradient.addColorStop(0.48, '#6a4534');
  gradient.addColorStop(1, '#2c2021');
  ctx.fillStyle = gradient;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(23,14,12,0.55)';
  ctx.lineWidth = 2;
  for (let xx = x + 18; xx < x + w; xx += 28) {
    roughLine(ctx, xx, y + 6, xx - 3, y + h - 8, 'rgba(24,15,13,0.34)', 1.5, 1.3, xx);
  }
  fillRoundRect(ctx, x + w * 0.18, y + 26, w * 0.64, h * 0.28, 3, 'rgba(20,25,22,0.2)', '#281b17', 2);
  fillRoundRect(ctx, x + w * 0.18, y + h * 0.48, w * 0.64, h * 0.34, 3, 'rgba(20,25,22,0.16)', '#281b17', 2);
  if (litEdge) {
    ctx.save();
    ctx.globalAlpha = 0.7;
    ctx.strokeStyle = '#e2a650';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 4, y + 8);
    ctx.lineTo(x + 4, y + h - 10);
    ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = '#d8a34d';
  ctx.beginPath();
  ctx.arc(x + w - 22, y + h * 0.52, 5, 0, Math.PI * 2);
  ctx.fill();
  if (number) {
    fillRoundRect(ctx, x + w / 2 - 28, y + 48, 56, 42, 5, '#142a2a', '#b98c46', 2);
    ctx.fillStyle = '#f4ce78';
    ctx.font = '700 28px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(number, x + w / 2, y + 70);
  }
}

export function drawWallPlanks(ctx, x, y, w, h, base, seed = 22) {
  const gradient = ctx.createLinearGradient(x, y, x, y + h);
  gradient.addColorStop(0, base);
  gradient.addColorStop(0.7, '#1d3937');
  gradient.addColorStop(1, '#132b2b');
  ctx.fillStyle = gradient;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(8,26,27,0.33)';
  ctx.lineWidth = 2;
  for (let xx = x + 28; xx < x + w; xx += 55) {
    roughLine(ctx, xx, y, xx - 5, y + h, 'rgba(8,26,27,0.3)', 1.7, 1.8, xx + seed);
  }
  const random = rng(seed * 17 + 5);
  ctx.save();
  for (let i = 0; i < 10; i += 1) {
    const sx = x + random() * w;
    const sy = y + random() * h * 0.82;
    const sw = 28 + random() * 90;
    const sh = 10 + random() * 44;
    ctx.globalAlpha = 0.045 + random() * 0.05;
    ctx.fillStyle = i % 3 === 0 ? '#d9b06a' : '#061819';
    ctx.beginPath();
    ctx.ellipse(sx, sy, sw, sh, random() * 0.25 - 0.1, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 0.11;
  ctx.strokeStyle = '#071b1c';
  for (let yy = y + 84; yy < y + h; yy += 118) {
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x, yy + random() * 8);
    ctx.lineTo(x + w, yy - random() * 8);
    ctx.stroke();
  }
  ctx.restore();
  paintTexture(ctx, x, y, w, h, seed, '#e7c98a', 0.035, 110);
}

export function drawShelf(ctx, x, y, w, objects = 8, seed = 1) {
  ctx.fillStyle = '#5d3d2b';
  ctx.fillRect(x, y, w, 12);
  ctx.fillStyle = '#321f18';
  ctx.fillRect(x + 4, y + 12, w - 8, 6);
  const colors = ['#b8653d', '#d39b4b', '#416f68', '#7c3f31', '#d8c48e', '#5f7d4e'];
  let cursor = x + 10;
  for (let i = 0; i < objects; i += 1) {
    const bw = 13 + ((seed + i * 7) % 12);
    const bh = 24 + ((seed + i * 11) % 26);
    ctx.fillStyle = colors[(seed + i) % colors.length];
    ctx.fillRect(cursor, y - bh, bw, bh);
    ctx.fillStyle = 'rgba(255,230,160,0.18)';
    ctx.fillRect(cursor + 2, y - bh + 4, 3, bh - 8);
    cursor += bw + 8 + ((seed + i * 5) % 8);
  }
}

export function drawHangingWire(ctx, x1, y1, x2, y2, sag = 24) {
  ctx.strokeStyle = '#101f20';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
}

export function drawNumberedSlippers(ctx, x, y) {
  const colors = ['#bd6d3d', '#386f6c', '#d2a852', '#405b65'];
  for (let i = 0; i < 4; i += 1) {
    const xx = x + i * 40;
    ctx.fillStyle = colors[i];
    ctx.beginPath();
    ctx.ellipse(xx, y, 17, 7, -0.14, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(xx + 11, y + 9, 17, 7, 0.12, 0, Math.PI * 2);
    ctx.fill();
  }
}
