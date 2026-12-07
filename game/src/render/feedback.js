import { itemDisplayName } from '../content/items.js';

function diamondPath(ctx, x, y, radius) {
  ctx.beginPath();
  ctx.moveTo(x, y - radius);
  ctx.lineTo(x + radius, y);
  ctx.lineTo(x, y + radius);
  ctx.lineTo(x - radius, y);
  ctx.closePath();
}

function markerPosition(hotspot) {
  const x = hotspot.x + hotspot.w - Math.min(22, Math.max(12, hotspot.w * 0.16));
  const y = hotspot.y + Math.min(22, Math.max(12, hotspot.h * 0.14));
  return { x, y };
}

function drawUseFitRing(ctx, hotspot, time) {
  const pulse = 0.5 + Math.sin(time * 6.4) * 0.5;
  ctx.save();
  ctx.strokeStyle = `rgba(166,239,209,${0.44 + pulse * 0.3})`;
  ctx.lineWidth = 2.4;
  ctx.setLineDash([4, 7]);
  ctx.lineDashOffset = -time * 42;
  ctx.beginPath();
  ctx.roundRect(hotspot.x - 6, hotspot.y - 6, hotspot.w + 12, hotspot.h + 12, 12);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

function drawAffordanceGlyph(ctx, hotspot, x, y, examined, time) {
  const pulse = 0.55 + Math.sin(time * 4.6 + hotspot.x * 0.013) * 0.24;
  const size = hotspot.kind === 'exit' ? 8.4 : hotspot.kind === 'character' ? 7.8 : 7.2;
  ctx.save();
  ctx.strokeStyle = examined ? 'rgba(194,224,210,0.24)' : `rgba(255,226,154,${0.24 + pulse * 0.18})`;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x, y, size + 4.2 + pulse * 1.2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowColor = hotspot.kind === 'exit' ? '#9ce5c5' : '#ffd985';
  ctx.shadowBlur = examined ? 2 : 8 + pulse * 6;
  ctx.fillStyle = examined ? 'rgba(181,214,197,0.56)' : `rgba(255,216,135,${0.76 + pulse * 0.2})`;
  diamondPath(ctx, x, y, size);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(8,24,24,0.86)';
  ctx.lineWidth = 1.3;
  ctx.stroke();

  ctx.strokeStyle = examined ? 'rgba(222,238,226,0.36)' : 'rgba(255,240,194,0.88)';
  ctx.lineWidth = 1.3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (hotspot.kind === 'exit') {
    ctx.moveTo(x - 2.8, y - 3.2);
    ctx.lineTo(x + 1.8, y);
    ctx.lineTo(x - 2.8, y + 3.2);
  } else if (hotspot.kind === 'character') {
    ctx.moveTo(x - 3.2, y);
    ctx.lineTo(x - 1.2, y);
    ctx.moveTo(x + 1.2, y);
    ctx.lineTo(x + 3.2, y);
  } else {
    ctx.moveTo(x, y - 3);
    ctx.lineTo(x, y + 1.2);
    ctx.moveTo(x, y + 3.4);
    ctx.lineTo(x, y + 3.8);
  }
  ctx.stroke();
  ctx.restore();
}

export function drawHotspotAffordances(ctx, state, hotspots, time, canUseSelected) {
  ctx.save();
  for (const hotspot of hotspots) {
    const examined = Boolean(state.examined[hotspot.id]);
    const useful = canUseSelected?.(hotspot) ?? false;
    if (useful) drawUseFitRing(ctx, hotspot, time);
    if (state.dialogue?.npc === hotspot.character) continue;
    if (examined && !useful && hotspot.kind !== 'exit') continue;
    const { x, y } = markerPosition(hotspot);
    ctx.save();
    ctx.globalAlpha = useful ? 1 : examined ? 0.42 : hotspot.kind === 'exit' ? 0.58 : 0.74;
    ctx.strokeStyle = useful ? 'rgba(166,239,209,0.64)' : 'rgba(255,216,135,0.36)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x - 15, y + 10);
    ctx.lineTo(x - 7, y + 3);
    ctx.stroke();
    drawAffordanceGlyph(ctx, hotspot, x, y, examined && !useful, time);
    ctx.restore();
  }
  ctx.restore();
}

export function drawSelectedItemCursor(ctx, selectedItem, x, y) {
  if (!selectedItem) return;
  const label = itemDisplayName(selectedItem).toUpperCase();
  ctx.save();
  ctx.font = '800 10px Inter, system-ui, sans-serif';
  const width = ctx.measureText(label).width + 30;
  const bx = Math.min(1280 - width - 14, x + 22);
  const by = Math.min(720 - 34, y + 26);
  ctx.fillStyle = 'rgba(8,26,26,0.9)';
  ctx.strokeStyle = 'rgba(255,217,135,0.66)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(bx, by, width, 24, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffd985';
  diamondPath(ctx, bx + 12, by + 12, 5);
  ctx.fill();
  ctx.fillStyle = '#fff0c7';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, bx + 23, by + 12.5);
  ctx.restore();
}

export function drawScreenFlash(ctx, age, color = '#ffd985') {
  if (age <= 0 || age >= 0.5) return;
  const alpha = Math.sin((1 - age / 0.5) * Math.PI * 0.5) * 0.18;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  ctx.fillRect(0, 0, 1280, 720);
  ctx.restore();
}
