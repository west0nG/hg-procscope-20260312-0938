import { useState, useEffect } from 'react'
import { useAlgorithm } from './hooks/useAlgorithm'
import { useParameters } from './hooks/useParameters'
import { useCanvasGrid } from './hooks/useCanvasGrid'
import { useAIAnalysis } from './hooks/useAIAnalysis'
import LeftPanel from './components/LeftPanel'
import RightPanel from './components/RightPanel'
import ApiKeyModal from './components/ApiKeyModal'

export default function App() {
  const { bundle, parseError, loadAlgorithm, schemaOverride, setSchemaOverride } = useAlgorithm()
  const { currentParams, updateParam } = useParameters(bundle?.paramSchema ?? [])
  const { grids, bestSeedIndex, setBestSeedIndex } = useCanvasGrid(bundle, currentParams)
  const { report, loading, error, analyze, apiConfig, setApiConfig } = useAIAnalysis()

  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  // Sync bestSeedIndex from AI report whenever report changes
  useEffect(() => {
    setBestSeedIndex(report?.bestSeedIndex ?? null)
  }, [report, setBestSeedIndex])

  function handleAnalyze() {
    analyze(grids, currentParams, bundle?.paramSchema ?? [])
  }

  function handleSaveApiKey(config) {
    setApiConfig(config)
    setIsSettingsOpen(false)
  }

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white">
      <header className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
        <h1 className="text-lg font-semibold tracking-tight">ProcScope</h1>
        <button
          onClick={() => setIsSettingsOpen(true)}
          className="px-3 py-1.5 rounded bg-gray-700 hover:bg-gray-600 active:bg-gray-500 text-sm transition-colors"
        >
          ⚙️ Settings
        </button>
      </header>

      <main className="flex flex-1 min-h-0">
        <div className="w-1/2 border-r border-gray-700 overflow-hidden flex flex-col">
          <LeftPanel
            bundle={bundle}
            parseError={parseError}
            onLoad={loadAlgorithm}
            schemaOverride={schemaOverride}
            onSchemaOverride={setSchemaOverride}
            paramDefs={bundle?.paramSchema ?? []}
            currentParams={currentParams}
            onParamChange={updateParam}
          />
        </div>
        <div className="w-1/2 overflow-hidden flex flex-col">
          <RightPanel
            grids={grids}
            bestSeedIndex={bestSeedIndex}
            report={report}
            loading={loading}
            error={error}
            onAnalyze={handleAnalyze}
            apiConfig={apiConfig}
            onOpenSettings={() => setIsSettingsOpen(true)}
          />
        </div>
      </main>

      <ApiKeyModal
        isOpen={isSettingsOpen}
        onSave={handleSaveApiKey}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  )
}
