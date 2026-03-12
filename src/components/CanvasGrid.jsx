import CanvasTile from './CanvasTile';

/**
 * @param {{ grids: number[][][]|null, bestSeedIndex: number|null, tileSize: number }} props
 */
export default function CanvasGrid({ grids, bestSeedIndex, tileSize = 8 }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {Array.from({ length: 9 }, (_, i) => (
        <CanvasTile
          key={i}
          grid={grids?.[i] ?? null}
          tileSize={tileSize}
          isHighlighted={i === bestSeedIndex}
        />
      ))}
    </div>
  );
}
