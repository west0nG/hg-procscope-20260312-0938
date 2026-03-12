import AlgorithmEditor from './AlgorithmEditor'
import ParameterPanel from './ParameterPanel'

/**
 * @param {{
 *   bundle: import('../types').AlgorithmBundle | null,
 *   parseError: string | null,
 *   onLoad: (source: string) => void,
 *   schemaOverride: import('../types').ParamDef[] | null,
 *   onSchemaOverride: (schema: import('../types').ParamDef[]) => void,
 *   paramDefs: import('../types').ParamDef[],
 *   currentParams: Record<string, number>,
 *   onParamChange: (name: string, value: number) => void
 * }} props
 */
export default function LeftPanel({ bundle, parseError, onLoad, schemaOverride, onSchemaOverride, paramDefs, currentParams, onParamChange }) {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex-1 min-h-0 overflow-auto">
        <AlgorithmEditor
          bundle={bundle}
          parseError={parseError}
          onLoad={onLoad}
          schemaOverride={schemaOverride}
          onSchemaOverride={onSchemaOverride}
        />
      </div>
      <div className="flex-shrink-0 max-h-64 overflow-y-auto border-t border-gray-700">
        <ParameterPanel
          paramDefs={paramDefs}
          currentParams={currentParams}
          onParamChange={onParamChange}
        />
      </div>
    </div>
  )
}
