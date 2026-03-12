import { useRef, useEffect } from 'react';
import * as canvasRenderer from '../services/canvasRenderer';

/**
 * @param {{ grid: number[][]|null, tileSize: number, isHighlighted: boolean }} props
 */
export default function CanvasTile({ grid, tileSize = 8, isHighlighted = false }) {
  const canvasRef = useRef(null);

  const defaultSize = 64 * 8; // 512px

  const width = grid ? grid[0].length * tileSize : defaultSize;
  const height = grid ? grid.length * tileSize : defaultSize;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (grid === null) {
      canvasRenderer.renderError(canvas);
    } else {
      canvasRenderer.renderGrid(canvas, grid, tileSize);
    }
  }, [grid, tileSize]);

  return (
    <div
      className={`inline-block rounded overflow-hidden border transition-all duration-200${isHighlighted ? ' ring-2 ring-green-400 border-green-400' : ' border-gray-700'}`}
    >
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="block"
      />
    </div>
  );
}
