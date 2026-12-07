export function rng(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

export function roundRectPath(ctx, x, y, w, h, r = 8) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
}

export function fillRoundRect(ctx, x, y, w, h, r, fill, stroke = null, lineWidth = 1) {
  roundRectPath(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

export function polygon(ctx, points, fill, stroke = null, lineWidth = 1) {
  ctx.beginPath();
  points.forEach(([x, y], index) => (index === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

export function roughLine(ctx, x1, y1, x2, y2, color, width = 2, wobble = 1.2, seed = 1) {
  const random = rng(seed);
  const pieces = 5;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i <= pieces; i += 1) {
    const t = i / pieces;
    const x = x1 + (x2 - x1) * t + (random() - 0.5) * wobble;
    const y = y1 + (y2 - y1) * t + (random() - 0.5) * wobble;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

export function paintTexture(ctx, x, y, w, h, seed, color = '#ffffff', alpha = 0.05, strokes = 90) {
  const random = rng(seed);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  for (let i = 0; i < strokes; i += 1) {
    const px = x + random() * w;
    const py = y + random() * h;
    const len = 8 + random() * 32;
    const angle = -0.4 + random() * 0.8;
    ctx.lineWidth = 0.5 + random() * 1.2;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + Math.cos(angle) * len, py + Math.sin(angle) * len);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawLampGlow(ctx, x, y, radius, color = 'rgba(231,166,76,0.34)', core = 'rgba(255,214,140,0.72)') {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, core);
  gradient.addColorStop(0.18, color);
  gradient.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawWetFloor(ctx, y, palette, seed = 12) {
  const gradient = ctx.createLinearGradient(0, y - 20, 0, 720);
  gradient.addColorStop(0, palette.shadow);
  gradient.addColorStop(0.35, '#0c2426');
  gradient.addColorStop(1, '#061819');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, y - 20, 1280, 740 - y);
  const random = rng(seed);
  ctx.save();
  ctx.globalAlpha = 0.17;
  for (let i = 0; i < 44; i += 1) {
    const px = random() * 1280;
    const py = y + random() * 112;
    const len = 24 + random() * 130;
    ctx.strokeStyle = i % 4 === 0 ? palette.warm : '#7ca9a0';
    ctx.lineWidth = 0.8 + random() * 1.6;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + len, py + (random() - 0.5) * 5);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawPuddle(ctx, x, y, w, color = '#183b3e', highlight = '#c89651') {
  const gradient = ctx.createRadialGradient(x + w / 2, y + 8, 2, x + w / 2, y + 12, w / 2);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, 'rgba(5,20,21,0)');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + 12, w / 2, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.strokeStyle = highlight;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + 12, w / 2.5, 6, 0, Math.PI * 0.04, Math.PI * 0.95);
  ctx.stroke();
  ctx.restore();
}

export function drawRain(ctx, time, intensity = 1, wind = -0.24) {
  ctx.save();
  ctx.lineCap = 'round';
  for (let layer = 0; layer < 3; layer += 1) {
    const count = Math.floor((34 + layer * 22) * intensity);
    const speed = 270 + layer * 120;
    const alpha = [0.18, 0.12, 0.07][layer];
    ctx.strokeStyle = `rgba(172,214,211,${alpha})`;
    ctx.lineWidth = 1.6 - layer * 0.4;
    for (let i = 0; i < count; i += 1) {
      const seed = i * 97 + layer * 331;
      const x = ((seed * 37 + time * speed) % 1420) - 70;
      const y = ((seed * 61 + time * speed * 1.7) % 820) - 70;
      const len = 18 + layer * 8 + (seed % 9);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + wind * len * 4, y + len);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawSteam(ctx, x, y, time, color = 'rgba(218,232,210,0.22)') {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  for (let i = 0; i < 4; i += 1) {
    const phase = time * 0.9 + i * 1.7;
    const sx = x + i * 10 - 15;
    ctx.beginPath();
    for (let p = 0; p < 5; p += 1) {
      const py = y - p * 13 - ((phase * 14) % 13);
      const px = sx + Math.sin(phase + p * 0.9) * (5 + p * 2);
      if (p === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
}

export function drawVignette(ctx, strength = 0.48) {
  const gradient = ctx.createRadialGradient(640, 350, 240, 640, 350, 790);
  gradient.addColorStop(0, 'rgba(0,0,0,0)');
  gradient.addColorStop(0.66, `rgba(2,13,15,${strength * 0.34})`);
  gradient.addColorStop(1, `rgba(0,8,10,${strength})`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1280, 720);
}

export function drawHotspotHalo(ctx, hotspot, time, mode = 'hover') {
  const pad = mode === 'hover' ? 5 : 3;
  const x = hotspot.x - pad;
  const y = hotspot.y - pad;
  const w = hotspot.w + pad * 2;
  const h = hotspot.h + pad * 2;
  ctx.save();
  const pulse = 0.5 + Math.sin(time * 5.2) * 0.18;
  ctx.strokeStyle = mode === 'hover' ? `rgba(255,216,135,${0.86 + pulse * 0.1})` : `rgba(154,229,198,${0.34 + pulse * 0.12})`;
  ctx.lineWidth = mode === 'hover' ? 2.5 : 1.5;
  ctx.setLineDash(mode === 'hover' ? [9, 6] : [5, 7]);
  ctx.lineDashOffset = -time * 28;
  roundRectPath(ctx, x, y, w, h, 10);
  ctx.stroke();
  ctx.setLineDash([]);
  if (mode === 'hover') {
    ctx.fillStyle = 'rgba(255,205,105,0.08)';
    roundRectPath(ctx, x, y, w, h, 10);
    ctx.fill();
  }
  ctx.restore();
}

export function drawHotspotTag(ctx, hotspot, x, y, active = false) {
  ctx.save();
  ctx.font = active ? '700 12px Inter, system-ui, sans-serif' : '650 10px Inter, system-ui, sans-serif';
  const label = hotspot.label.toUpperCase();
  const width = Math.ceil(ctx.measureText(label).width) + 16;
  const height = active ? 24 : 20;
  const bx = Math.max(8, Math.min(1280 - width - 8, x - width / 2));
  const by = Math.max(82, y - 12);
  fillRoundRect(ctx, bx, by, width, height, 4, active ? 'rgba(18,35,34,0.93)' : 'rgba(11,28,29,0.78)', active ? '#ffd987' : 'rgba(155,226,196,0.42)', 1);
  ctx.fillStyle = active ? '#ffe5a7' : '#bfe4d7';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, bx + width / 2, by + height / 2 + 0.5);
  ctx.restore();
}

export function drawPaper(ctx, x, y, w, h, rotation = 0, fill = '#d7c8a2') {
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate(rotation);
  ctx.fillStyle = fill;
  ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = 'rgba(70,47,28,0.45)';
  ctx.lineWidth = 1;
  for (let yy = -h / 2 + 12; yy < h / 2 - 4; yy += 9) {
    ctx.beginPath();
    ctx.moveTo(-w / 2 + 8, yy);
    ctx.lineTo(w / 2 - 8, yy + 1);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawLeaf(ctx, x, y, length, width, angle, fill, vein = 'rgba(16,65,45,0.42)') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(length * 0.18, -width, length * 0.82, -width * 0.72, length, 0);
  ctx.bezierCurveTo(length * 0.82, width * 0.72, length * 0.18, width, 0, 0);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = vein;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(4, 0);
  ctx.lineTo(length - 5, 0);
  ctx.stroke();
  ctx.restore();
}

export function drawRainSplashes(ctx, time, floorY, intensity = 1, x0 = 20, x1 = 1260) {
  ctx.save();
  ctx.lineWidth = 1.2;
  const count = Math.floor(34 * intensity);
  for (let i = 0; i < count; i += 1) {
    const lane = i % 4;
    const cycle = (time * (1.15 + lane * 0.08) + i * 0.173) % 1;
    const spread = x1 - x0;
    const x = x0 + ((i * 97 + lane * 181) % 997) / 997 * spread;
    const y = floorY + 8 + lane * 19 + ((i * 31) % 17);
    const rx = 2 + cycle * 11;
    const alpha = (1 - cycle) * 0.26 * intensity;
    ctx.strokeStyle = `rgba(181,221,216,${alpha})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, 2.2 + cycle * 2.2, 0, Math.PI * 0.05, Math.PI * 0.95);
    ctx.stroke();
    if (cycle < 0.28) {
      ctx.fillStyle = `rgba(203,232,226,${alpha * 1.25})`;
      ctx.fillRect(x - 0.8, y - 8 - cycle * 12, 1.6, 6);
    }
  }
  ctx.restore();
}

export function drawLightShaft(ctx, x, y, topWidth, bottomWidth, height, color = 'rgba(239,181,91,0.12)', lean = 0) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const gradient = ctx.createLinearGradient(x, y, x + lean, y + height);
  gradient.addColorStop(0, color);
  gradient.addColorStop(0.72, color.replace(/0\.\d+\)/, '0.035)'));
  gradient.addColorStop(1, 'rgba(0,0,0,0)');
  polygon(ctx, [
    [x - topWidth / 2, y],
    [x + topWidth / 2, y],
    [x + lean + bottomWidth / 2, y + height],
    [x + lean - bottomWidth / 2, y + height],
  ], gradient);
  ctx.restore();
}

export function drawPainterlyGrain(ctx, seed = 77, alpha = 0.035) {
  const random = rng(seed);
  ctx.save();
  ctx.globalAlpha = alpha;
  for (let i = 0; i < 150; i += 1) {
    const x = random() * 1280;
    const y = random() * 720;
    const len = 12 + random() * 52;
    const warm = random() > 0.5;
    ctx.strokeStyle = warm ? '#e6b565' : '#77aaa3';
    ctx.lineWidth = 0.45 + random() * 0.75;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len * (random() - 0.35), y + len * (random() - 0.5) * 0.24);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawGroundReflection(ctx, x, y, w, h, color, alpha = 0.16) {
  ctx.save();
  const gradient = ctx.createLinearGradient(x, y, x, y + h);
  gradient.addColorStop(0, color.replace('ALPHA', String(alpha)));
  gradient.addColorStop(1, color.replace('ALPHA', '0'));
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h * 0.28, w / 2, h * 0.32, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
