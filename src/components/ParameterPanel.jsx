import ParamSlider from './ParamSlider'

/**
 * @param {{
 *   paramDefs: import('../types').ParamDef[],
 *   currentParams: Record<string, number>,
 *   onParamChange: (name: string, value: number) => void
 * }} props
 */
export default function ParameterPanel({ paramDefs, currentParams, onParamChange }) {
  const isEmpty = !paramDefs || paramDefs.length === 0

  function handleCopy() {
    navigator.clipboard.writeText(JSON.stringify(currentParams, null, 2))
  }

  if (isEmpty) {
    return (
      <div className="flex flex-col h-full items-center justify-center text-gray-500 text-sm px-4">
        Load an algorithm to see parameters
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto px-4 divide-y divide-gray-700">
        {paramDefs.map((paramDef) => (
          <ParamSlider
            key={paramDef.name}
            paramDef={paramDef}
            currentValue={currentParams[paramDef.name] ?? paramDef.default}
            onChangeCommitted={onParamChange}
          />
        ))}
      </div>

      <div className="px-4 py-3 border-t border-gray-700 bg-gray-800">
        <button
          onClick={handleCopy}
          className="mb-2 px-4 py-2 rounded bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-sm font-medium transition-colors w-full"
        >
          Copy Parameters
        </button>
        <pre className="text-xs text-gray-400 bg-gray-900 rounded p-2 overflow-x-auto font-mono whitespace-pre-wrap break-all border border-gray-700">
          {JSON.stringify(currentParams, null, 2)}
        </pre>
      </div>
    </div>
  )
}
