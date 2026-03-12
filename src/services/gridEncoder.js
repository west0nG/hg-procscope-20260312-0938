/**
 * Encode a list of 2D grids into a compact RLE string.
 * Format: each grid is "WxH:RLE_DATA\n"
 * RLE: walls as "nW", floors as "nF" (e.g., "3W2F1W")
 *
 * @param {number[][][]} grids
 * @returns {string}
 */
export function encodeGrids(grids) {
  const parts = [];

  for (const grid of grids) {
    if (!grid || grid.length === 0) {
      parts.push('0x0:');
      continue;
    }

    const height = grid.length;
    const width = grid[0].length;

    // Flatten grid into sequence of cell values (row-major)
    const cells = [];
    for (let r = 0; r < height; r++) {
      for (let c = 0; c < width; c++) {
        cells.push(grid[r][c] === 1 ? 1 : 0);
      }
    }

    // RLE encode
    let rle = '';
    let i = 0;
    while (i < cells.length) {
      const val = cells[i];
      let count = 1;
      while (i + count < cells.length && cells[i + count] === val) {
        count++;
      }
      rle += `${count}${val === 1 ? 'W' : 'F'}`;
      i += count;
    }

    parts.push(`${width}x${height}:${rle}`);
  }

  return parts.join('\n');
}

/**
 * Decode an RLE string back into a list of 2D grids.
 *
 * @param {string} encoded
 * @returns {number[][][]}
 */
export function decodeGrids(encoded) {
  const grids = [];
  const lines = encoded.split('\n').filter((l) => l.trim().length > 0);

  for (const line of lines) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;

    const dims = line.slice(0, colonIdx);
    const rle = line.slice(colonIdx + 1);

    const [wStr, hStr] = dims.split('x');
    const width = parseInt(wStr, 10);
    const height = parseInt(hStr, 10);

    if (!width || !height) {
      grids.push([]);
      continue;
    }

    // Decode RLE
    const cells = [];
    const tokenRegex = /(\d+)([WF])/g;
    let m;
    while ((m = tokenRegex.exec(rle)) !== null) {
      const count = parseInt(m[1], 10);
      const val = m[2] === 'W' ? 1 : 0;
      for (let i = 0; i < count; i++) {
        cells.push(val);
      }
    }

    // Reshape into 2D grid
    const grid = [];
    for (let r = 0; r < height; r++) {
      grid[r] = [];
      for (let c = 0; c < width; c++) {
        grid[r][c] = cells[r * width + c] ?? 0;
      }
    }

    grids.push(grid);
  }

  return grids;
}
