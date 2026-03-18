import { beforeAll } from 'vitest';
import { initCanvasKit } from '../src/image/canvaskit.js';

beforeAll(async () => {
  await initCanvasKit();
});
