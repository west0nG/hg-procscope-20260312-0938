import CanvasGrid from './CanvasGrid'
import AIScorePanel from './AIScorePanel'

/**
 * @param {{
 *   grids: import('../types').GeneratedGrids | null,
 *   bestSeedIndex: number | null,
 *   report: import('../types').QualityReport | null,
 *   loading: boolean,
 *   error: string | null,
 *   onAnalyze: () => void,
 *   apiConfig: import('../types').ApiConfig | null,
 *   onOpenSettings: () => void
 * }} props
 */
export default function RightPanel({ grids, bestSeedIndex, report, loading, error, onAnalyze, apiConfig, onOpenSettings }) {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex-1 min-h-0 overflow-auto p-2">
        <CanvasGrid
          grids={grids}
          bestSeedIndex={bestSeedIndex}
        />
      </div>
      <div className="flex-shrink-0 overflow-y-auto border-t border-gray-700 max-h-64">
        <AIScorePanel
          report={report}
          loading={loading}
          error={error}
          onAnalyze={onAnalyze}
          apiConfig={apiConfig}
          onOpenSettings={onOpenSettings}
        />
      </div>
    </div>
  )
}
