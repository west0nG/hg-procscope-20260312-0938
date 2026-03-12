/**
 * A complete cellular automata dungeon generator.
 * Signature: ({ birthThreshold, fillChance, width, height, seed }) => number[][]
 * Returns a 2D grid of 0s (floor) and 1s (wall).
 */
export const SAMPLE_ALGORITHM_SOURCE = `({ birthThreshold = 4, fillChance = 0.45, width = 64, height = 64, seed = 0 }) => {
  // Mulberry32 PRNG seeded from seed param
  let s = seed >>> 0;
  function mulberry32() {
    s += 0x6D2B79F5;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  // Initialize grid randomly
  const grid = [];
  for (let r = 0; r < height; r++) {
    grid[r] = [];
    for (let c = 0; c < width; c++) {
      // Border cells are always walls
      if (r === 0 || r === height - 1 || c === 0 || c === width - 1) {
        grid[r][c] = 1;
      } else {
        grid[r][c] = mulberry32() < fillChance ? 1 : 0;
      }
    }
  }

  // Cellular automata smoothing — 4 iterations
  for (let iter = 0; iter < 4; iter++) {
    const next = [];
    for (let r = 0; r < height; r++) {
      next[r] = [];
      for (let c = 0; c < width; c++) {
        if (r === 0 || r === height - 1 || c === 0 || c === width - 1) {
          next[r][c] = 1;
          continue;
        }
        let wallCount = 0;
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue;
            const nr = r + dr;
            const nc = c + dc;
            if (nr < 0 || nr >= height || nc < 0 || nc >= width) {
              wallCount++;
            } else {
              wallCount += grid[nr][nc];
            }
          }
        }
        // Birth threshold: if neighbor wall count >= birthThreshold, cell becomes wall
        next[r][c] = wallCount >= birthThreshold ? 1 : 0;
      }
    }
    for (let r = 0; r < height; r++) {
      grid[r] = next[r];
    }
  }

  return grid;
}`;
