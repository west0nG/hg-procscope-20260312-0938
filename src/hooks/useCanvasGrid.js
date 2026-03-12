import { useState, useEffect } from 'react';

/**
 * Hook that runs the procedural generation algorithm with 9 different seeds
 * and exposes the resulting grids plus a best-seed highlight index.
 *
 * @param {import('../types.js').AlgorithmBundle | null} bundle
 * @param {import('../types.js').CurrentParams} currentParams
 * @returns {{
 *   grids: import('../types.js').GeneratedGrids | null,
 *   bestSeedIndex: number | null,
 *   setBestSeedIndex: (index: number | null) => void,
 * }}
 */
export function useCanvasGrid(bundle, currentParams) {
  /** @type {[import('../types.js').GeneratedGrids | null, Function]} */
  const [grids, setGrids] = useState(null);
  /** @type {[number | null, Function]} */
  const [bestSeedIndex, setBestSeedIndex] = useState(null);

  // Re-generate all 9 grids whenever bundle or params change
  useEffect(() => {
    if (!bundle) {
      setGrids(null);
      return;
    }

    const results = [];
    for (let i = 0; i < 9; i++) {
      try {
        const grid = bundle.fn({ ...currentParams, seed: i });
        results.push(grid);
      } catch {
        results.push(null);
      }
    }

    setGrids(results);
  }, [bundle, currentParams]);

  // Clear the highlight whenever params change (new render cycle, old score stale)
  useEffect(() => {
    setBestSeedIndex(null);
  }, [currentParams]);

  return { grids, bestSeedIndex, setBestSeedIndex };
}
