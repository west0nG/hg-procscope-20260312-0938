const FLOOR_COLOR = '#1a1a2e';
const WALL_COLOR = '#4a4e69';
const ERROR_COLOR = '#ff4444';

/**
 * Render a 2D grid onto a canvas element.
 *
 * @param {HTMLCanvasElement} canvas
 * @param {number[][]} grid - 2D array where 0=floor, 1=wall
 * @param {number} [tileSize=8]
 */
export function renderGrid(canvas, grid, tileSize = 8) {
  if (!canvas || !grid || grid.length === 0) return;

  const rows = grid.length;
  const cols = grid[0].length;

  canvas.width = cols * tileSize;
  canvas.height = rows * tileSize;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      ctx.fillStyle = grid[r][c] === 1 ? WALL_COLOR : FLOOR_COLOR;
      ctx.fillRect(c * tileSize, r * tileSize, tileSize, tileSize);
    }
  }
}

/**
 * Render a solid error pattern on the canvas.
 *
 * @param {HTMLCanvasElement} canvas
 */
export function renderError(canvas) {
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const tileSize = 8;
  const cols = Math.max(Math.floor(canvas.width / tileSize), 8);
  const rows = Math.max(Math.floor(canvas.height / tileSize), 8);

  canvas.width = cols * tileSize;
  canvas.height = rows * tileSize;

  ctx.fillStyle = ERROR_COLOR;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw a checkerboard error pattern
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if ((r + c) % 2 === 0) {
        ctx.fillRect(c * tileSize, r * tileSize, tileSize, tileSize);
      }
    }
  }
}
