import { polygon } from './paint.js';

function shadow(ctx, x, floorY, width = 66) {
  ctx.save();
  const gradient = ctx.createRadialGradient(x, floorY + 4, 2, x, floorY + 4, width / 2);
  gradient.addColorStop(0, 'rgba(0,0,0,0.46)');
  gradient.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.ellipse(x, floorY + 5, width / 2, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function limb(ctx, x1, y1, x2, y2, width, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function verticalFill(ctx, x, y, w, h, top, middle, bottom) {
  const gradient = ctx.createLinearGradient(x, y, x, y + h);
  gradient.addColorStop(0, top);
  gradient.addColorStop(0.55, middle);
  gradient.addColorStop(1, bottom);
  return gradient;
}

function head(ctx, x, y, skin, hair, faceDirection = 1, options = {}) {
  ctx.save();
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(x, y, 13, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(71,37,25,0.16)';
  ctx.beginPath();
  ctx.ellipse(x - faceDirection * 4, y + 4, 8, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = hair;
  if (options.hijab) {
    ctx.beginPath();
    ctx.ellipse(x - faceDirection * 1, y - 3, 16, 17, 0, Math.PI * 0.88, Math.PI * 2.08);
    ctx.fill();
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.ellipse(x + faceDirection * 2, y + 2, 10, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.ellipse(x - faceDirection * 2, y - 8, 13, 8, -0.12 * faceDirection, Math.PI * 0.94, Math.PI * 2.06);
    ctx.fill();
    if (options.bun) {
      ctx.beginPath();
      ctx.arc(x - faceDirection * 11, y - 8, 6.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.fillStyle = '#15110f';
  ctx.beginPath();
  ctx.arc(x + faceDirection * 5, y, 1.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(55,29,21,0.68)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(x + faceDirection * 3, y + 8);
  ctx.quadraticCurveTo(x + faceDirection * 7, y + 10, x + faceDirection * 10, y + 7);
  ctx.stroke();
  ctx.restore();
}

function sandal(ctx, x, y, flip = 1) {
  ctx.save();
  ctx.fillStyle = '#0c1415';
  ctx.beginPath();
  ctx.ellipse(x, y, 10, 3.8, 0.08 * flip, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#9e743c';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(x - 4 * flip, y - 2);
  ctx.lineTo(x + 3 * flip, y - 5);
  ctx.stroke();
  ctx.restore();
}

export function drawLaras(ctx, player, floorY, time, gesture = null) {
  const x = player.x;
  const walking = player.walking;
  const stride = walking ? Math.sin(player.step * 9) : 0;
  const bob = walking ? Math.abs(Math.sin(player.step * 9)) * 3 : Math.sin(time * 1.7) * 1.1;
  const facing = player.facing || 1;
  const y = floorY - bob;
  const reachT = gesture ? Math.max(0, 1 - gesture.age / gesture.life) : 0;
  const reaching = Boolean(gesture && reachT > 0);
  shadow(ctx, x, floorY, walking ? 78 : 68);

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, 1);

  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.scale(1, -0.38);
  ctx.translate(0, -floorY * 2 - 20);
  ctx.fillStyle = '#d5a64b';
  ctx.fillRect(-14, -114, 28, 76);
  ctx.restore();

  const legA = -14 + stride * 8;
  const legB = 14 - stride * 8;
  limb(ctx, -7, -62, legA, -11, 8, '#202b2b');
  limb(ctx, 8, -62, legB, -11, 8, '#182325');
  limb(ctx, legA, -11, legA - 4, -1, 5, '#0d1516');
  limb(ctx, legB, -11, legB + 4, -1, 5, '#0d1516');
  sandal(ctx, legA - 5, 0, -1);
  sandal(ctx, legB + 5, 0, 1);

  const coatFill = verticalFill(ctx, 0, -110, 0, 68, '#e5b84f', '#d59b35', '#9c662b');
  polygon(ctx, [[-20, -106], [18, -106], [27, -55], [15, -46], [-16, -47], [-27, -57]], coatFill, '#67421f', 1.6);
  polygon(ctx, [[-11, -104], [11, -104], [8, -55], [-8, -55]], 'rgba(238,190,82,0.72)');
  ctx.strokeStyle = 'rgba(255,228,143,0.42)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-15, -97);
  ctx.lineTo(18, -61);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(83,48,22,0.72)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-18, -91);
  ctx.lineTo(19, -65);
  ctx.stroke();
  ctx.fillStyle = '#4d3525';
  ctx.fillRect(4, -74, 15, 11);
  ctx.fillStyle = '#e2bb61';
  ctx.fillRect(-8, -48, 16, 6);

  if (reaching) {
    const extension = 16 + reachT * 18;
    limb(ctx, -17, -94, -27, -61, 7, '#c98f36');
    limb(ctx, 17, -94, 31 + extension, -76, 7, '#d7a647');
    limb(ctx, -27, -61, -30, -50, 5, '#9d6444');
    limb(ctx, 31 + extension, -76, 39 + extension, -73, 5, '#a96f4e');
    if (gesture.itemId) {
      ctx.save();
      ctx.shadowColor = '#ffd985';
      ctx.shadowBlur = 8;
      ctx.fillStyle = gesture.itemId === 'coconutOil' ? '#e7c66e' : '#a6efd1';
      ctx.beginPath();
      ctx.ellipse(43 + extension, -73, 6, 8, 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  } else {
    limb(ctx, -17, -94, -29 + stride * 4, -60, 7, '#c98f36');
    limb(ctx, 17, -94, 27 - stride * 4, -64, 7, '#c98f36');
    limb(ctx, -29 + stride * 4, -60, -31 + stride * 4, -49, 5, '#9d6444');
    limb(ctx, 27 - stride * 4, -64, 31 - stride * 4, -52, 5, '#9d6444');
  }

  ctx.fillStyle = '#8f5b3d';
  ctx.fillRect(-2, -111, 7, 8);
  head(ctx, 2, -123, '#a96f4e', '#171313', 1, { bun: true });
  ctx.strokeStyle = 'rgba(255,226,139,0.36)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(12, -105);
  ctx.quadraticCurveTo(22, -80, 18, -54);
  ctx.stroke();
  ctx.restore();
}

function tien(ctx, x, floorY, time) {
  const sway = Math.sin(time * 1.1) * 1.2;
  shadow(ctx, x, floorY, 74);
  ctx.save();
  ctx.translate(x + sway, floorY);
  limb(ctx, -7, -64, -12, -7, 8, '#202c2c');
  limb(ctx, 8, -64, 12, -7, 8, '#202c2c');
  sandal(ctx, -15, -2, -1);
  sandal(ctx, 15, -2, 1);
  polygon(ctx, [[-24, -105], [20, -106], [31, -50], [15, -39], [-19, -41], [-30, -53]], verticalFill(ctx, 0, -106, 0, 68, '#327b73', '#245f5e', '#173f42'), '#102f31', 1.6);
  polygon(ctx, [[-26, -101], [-5, -112], [23, -102], [10, -78], [-12, -79]], '#2f7770', '#173f42', 1);
  limb(ctx, -19, -90, -30, -61, 7, '#245f5e');
  limb(ctx, 19, -90, 30, -65, 7, '#245f5e');
  ctx.fillStyle = '#b68d55';
  ctx.fillRect(-20, -71, 38, 19);
  ctx.strokeStyle = '#563a23';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-20, -71, 38, 19);
  ctx.strokeStyle = 'rgba(83,55,29,0.7)';
  for (let yy = -66; yy < -53; yy += 5) {
    ctx.beginPath();
    ctx.moveTo(-15, yy);
    ctx.lineTo(13, yy);
    ctx.stroke();
  }
  ctx.fillStyle = '#87553d';
  ctx.fillRect(-3, -111, 7, 8);
  head(ctx, 0, -123, '#9f6748', '#d2c5a9', -1, { hijab: true });
  ctx.strokeStyle = '#d7a84e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-17, -112);
  ctx.quadraticCurveTo(0, -104, 18, -112);
  ctx.stroke();
  ctx.restore();
}

function damas(ctx, x, floorY, time) {
  const breathe = Math.sin(time * 1.5) * 1.5;
  shadow(ctx, x, floorY, 72);
  ctx.save();
  ctx.translate(x, floorY + breathe * 0.3);
  limb(ctx, -7, -64, -13, -6, 8, '#202825');
  limb(ctx, 8, -64, 13, -6, 8, '#202825');
  sandal(ctx, -15, -1, -1);
  sandal(ctx, 16, -1, 1);
  polygon(ctx, [[-20, -102], [18, -102], [24, -50], [12, -41], [-14, -42], [-24, -52]], verticalFill(ctx, 0, -102, 0, 62, '#668551', '#536f3f', '#2f442c'), '#263722', 1.5);
  ctx.fillStyle = 'rgba(226,217,190,0.14)';
  ctx.fillRect(-14, -92, 29, 7);
  limb(ctx, -16, -91, -28, -61, 7, '#8e573d');
  limb(ctx, 16, -91, 29, -67, 7, '#8e573d');
  ctx.strokeStyle = '#e4dcc6';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(13, -112);
  ctx.quadraticCurveTo(29, -84, 20, -55);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(80,76,59,0.45)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(17, -101);
  ctx.quadraticCurveTo(25, -81, 20, -61);
  ctx.stroke();
  ctx.fillStyle = '#714631';
  ctx.fillRect(-3, -110, 7, 8);
  head(ctx, 0, -120, '#8e573d', '#15110f', 1);
  ctx.fillStyle = '#15110f';
  ctx.fillRect(-10, -137, 20, 7);
  ctx.restore();
}

function ningrum(ctx, x, floorY, time) {
  const shift = Math.sin(time * 1.2 + 2) * 1.1;
  shadow(ctx, x, floorY, 68);
  ctx.save();
  ctx.translate(x + shift, floorY);
  limb(ctx, -6, -63, -11, -7, 8, '#263031');
  limb(ctx, 7, -63, 12, -7, 8, '#263031');
  sandal(ctx, -14, -2, -1);
  sandal(ctx, 15, -2, 1);
  polygon(ctx, [[-21, -104], [19, -104], [26, -48], [12, -38], [-14, -39], [-26, -50]], verticalFill(ctx, 0, -104, 0, 66, '#eee4cd', '#d6cebb', '#9b927e'), '#797466', 1.4);
  ctx.strokeStyle = '#5d8a91';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-19, -88);
  ctx.lineTo(19, -88);
  ctx.stroke();
  limb(ctx, -16, -92, -27, -62, 7, '#d6cebb');
  limb(ctx, 16, -92, 27, -63, 7, '#d6cebb');
  ctx.fillStyle = '#895c42';
  ctx.fillRect(-2, -111, 7, 8);
  head(ctx, 1, -121, '#a96f4e', '#221715', -1);
  ctx.strokeStyle = '#5d8a91';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-13, -131);
  ctx.quadraticCurveTo(1, -140, 15, -130);
  ctx.stroke();
  ctx.restore();
}

export function drawNpc(ctx, npc, x, floorY, time) {
  if (npc === 'tien') tien(ctx, x, floorY, time);
  else if (npc === 'damas') damas(ctx, x, floorY, time);
  else if (npc === 'ningrum') ningrum(ctx, x, floorY, time);
}
