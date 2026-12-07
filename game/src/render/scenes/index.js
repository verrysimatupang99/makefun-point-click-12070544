import { paintAlley } from './alley.js';
import { paintCorridor } from './corridor.js';
import { paintKitchen } from './kitchen.js';
import { paintPorch } from './porch.js';
import { paintRoom13 } from './room13.js';
import { paintRooftop } from './rooftop.js';
import { drawPainterlyGrain, drawRain, drawRainSplashes, drawVignette } from '../paint.js';

const painters = {
  porch: paintPorch,
  kitchen: paintKitchen,
  corridor: paintCorridor,
  room13: paintRoom13,
  alley: paintAlley,
  rooftop: paintRooftop,
};

export function paintScene(ctx, state, time) {
  const painter = painters[state.scene] ?? paintPorch;
  painter(ctx, state, time);
}

export function paintWeather(ctx, state, time) {
  const outdoor = state.scene === 'porch' || state.scene === 'alley' || state.scene === 'rooftop';
  const doorwayRain = state.scene === 'kitchen' || state.scene === 'corridor';
  const floorY = state.scene === 'rooftop' ? 620 : state.scene === 'room13' ? 600 : 608;
  if (outdoor) {
    drawRainSplashes(ctx, time, floorY, state.scene === 'rooftop' ? 0.9 : 1.15);
    drawRain(ctx, time, state.scene === 'rooftop' ? 1.2 : 1);
  } else if (doorwayRain) {
    drawRainSplashes(ctx, time, floorY, 0.24, 20, 330);
    drawRain(ctx, time * 0.7, 0.22);
  }
  drawVignette(ctx, state.scene === 'rooftop' ? 0.34 : 0.45);
  drawPainterlyGrain(ctx, 8200 + state.scene.length * 17, outdoor ? 0.026 : 0.019);
}
