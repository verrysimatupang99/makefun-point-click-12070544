import { polygon } from './paint.js';

function shadow(ctx, x, floorY, width = 66) {
  ctx.save();
  const gradient = ctx.createRadialGradient(x, floorY + 4, 2, x, floorY + 4, width / 2);
  gradient.addColorStop(0, 'rgba(0,0,0,0.42)');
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

function head(ctx, x, y, skin, hair, faceDirection = 1) {
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(x, y, 13, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.ellipse(x - faceDirection * 2, y - 7, 13, 8, -0.12 * faceDirection, Math.PI * 0.94, Math.PI * 2.06);
  ctx.fill();
  ctx.fillStyle = '#15110f';
  ctx.beginPath();
  ctx.arc(x + faceDirection * 5, y, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(55,29,21,0.65)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(x + faceDirection * 3, y + 8);
  ctx.quadraticCurveTo(x + faceDirection * 7, y + 10, x + faceDirection * 10, y + 7);
  ctx.stroke();
}

export function drawLaras(ctx, player, floorY, time) {
  const x = player.x;
  const walking = player.walking;
  const stride = walking ? Math.sin(player.step * 9) : 0;
  const bob = walking ? Math.abs(Math.sin(player.step * 9)) * 3 : Math.sin(time * 1.7) * 1.1;
  const facing = player.facing || 1;
  const y = floorY - bob;
  shadow(ctx, x, floorY, walking ? 74 : 64);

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

  limb(ctx, -6, -62, -14 + stride * 7, -10, 8, '#222a2a');
  limb(ctx, 7, -62, 14 - stride * 7, -10, 8, '#1a2324');
  limb(ctx, -14 + stride * 7, -10, -18 + stride * 7, 0, 5, '#0e1516');
  limb(ctx, 14 - stride * 7, -10, 18 - stride * 7, 0, 5, '#0e1516');

  polygon(ctx, [[-19, -105], [18, -105], [25, -55], [14, -48], [-15, -49], [-25, -56]], '#d8a13f', '#6f4b22', 1.5);
  polygon(ctx, [[-11, -103], [10, -103], [7, -55], [-7, -55]], '#e1b452');
  ctx.strokeStyle = '#6c4420';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-16, -98);
  ctx.lineTo(18, -62);
  ctx.stroke();

  limb(ctx, -17, -94, -29 + stride * 4, -60, 7, '#c98f36');
  limb(ctx, 17, -94, 27 - stride * 4, -64, 7, '#c98f36');
  limb(ctx, -29 + stride * 4, -60, -31 + stride * 4, -49, 5, '#9d6444');
  limb(ctx, 27 - stride * 4, -64, 31 - stride * 4, -52, 5, '#9d6444');

  head(ctx, 2, -122, '#a96f4e', '#171313', 1);
  ctx.fillStyle = '#171313';
  ctx.beginPath();
  ctx.arc(-10, -124, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#dbb34f';
  ctx.fillRect(-7, -48, 14, 7);
  ctx.restore();
}

function tien(ctx, x, floorY, time) {
  const sway = Math.sin(time * 1.1) * 1.2;
  shadow(ctx, x, floorY, 70);
  ctx.save();
  ctx.translate(x + sway, floorY);
  limb(ctx, -7, -64, -12, -7, 8, '#263130');
  limb(ctx, 8, -64, 12, -7, 8, '#263130');
  polygon(ctx, [[-23, -104], [20, -105], [30, -50], [14, -40], [-18, -42], [-29, -52]], '#245f5e', '#102f31', 1.6);
  polygon(ctx, [[-25, -101], [-5, -111], [22, -102], [10, -79], [-11, -80]], '#2f7770');
  limb(ctx, -19, -90, -30, -61, 7, '#245f5e');
  limb(ctx, 19, -90, 30, -65, 7, '#245f5e');
  ctx.fillStyle = '#b68d55';
  ctx.fillRect(-19, -70, 36, 18);
  ctx.strokeStyle = '#563a23';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-19, -70, 36, 18);
  head(ctx, 0, -122, '#9f6748', '#d2c5a9', -1);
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
  shadow(ctx, x, floorY, 68);
  ctx.save();
  ctx.translate(x, floorY + breathe * 0.3);
  limb(ctx, -7, -64, -13, -6, 8, '#202825');
  limb(ctx, 8, -64, 13, -6, 8, '#202825');
  polygon(ctx, [[-19, -101], [18, -101], [23, -50], [11, -42], [-13, -43], [-23, -52]], '#536f3f', '#263722', 1.5);
  limb(ctx, -16, -91, -28, -61, 7, '#8e573d');
  limb(ctx, 16, -91, 29, -67, 7, '#8e573d');
  ctx.strokeStyle = '#e4dcc6';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(13, -112);
  ctx.quadraticCurveTo(28, -84, 20, -56);
  ctx.stroke();
  head(ctx, 0, -119, '#8e573d', '#15110f', 1);
  ctx.fillStyle = '#15110f';
  ctx.fillRect(-10, -137, 20, 7);
  ctx.restore();
}

function ningrum(ctx, x, floorY, time) {
  const shift = Math.sin(time * 1.2 + 2) * 1.1;
  shadow(ctx, x, floorY, 64);
  ctx.save();
  ctx.translate(x + shift, floorY);
  limb(ctx, -6, -63, -11, -7, 8, '#263031');
  limb(ctx, 7, -63, 12, -7, 8, '#263031');
  polygon(ctx, [[-20, -103], [19, -103], [25, -48], [11, -39], [-13, -40], [-25, -49]], '#d6cebb', '#797466', 1.4);
  ctx.strokeStyle = '#5d8a91';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-19, -88);
  ctx.lineTo(19, -88);
  ctx.stroke();
  limb(ctx, -16, -92, -27, -62, 7, '#d6cebb');
  limb(ctx, 16, -92, 27, -63, 7, '#d6cebb');
  head(ctx, 1, -120, '#a96f4e', '#221715', -1);
  ctx.strokeStyle = '#5d8a91';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-13, -130);
  ctx.quadraticCurveTo(1, -139, 15, -129);
  ctx.stroke();
  ctx.restore();
}

export function drawNpc(ctx, npc, x, floorY, time) {
  if (npc === 'tien') tien(ctx, x, floorY, time);
  else if (npc === 'damas') damas(ctx, x, floorY, time);
  else if (npc === 'ningrum') ningrum(ctx, x, floorY, time);
}
