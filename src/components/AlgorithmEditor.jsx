import { useRef } from 'react'
import Editor from '@monaco-editor/react'
import { SAMPLE_ALGORITHM_SOURCE } from '../services/sampleAlgorithm'
import SchemaEditor from './SchemaEditor'

/**
 * @param {{
 *   bundle: import('../types').AlgorithmBundle | null,
 *   parseError: string | null,
 *   onLoad: (source: string) => void,
 *   schemaOverride: import('../types').ParamDef[] | null,
 *   onSchemaOverride: (schema: import('../types').ParamDef[]) => void
 * }} props
 */
export default function AlgorithmEditor({ bundle, parseError, onLoad, schemaOverride, onSchemaOverride }) {
  const editorRef = useRef(null)

  function handleEditorMount(editor) {
    editorRef.current = editor
  }

  function handleLoad() {
    if (editorRef.current) {
      onLoad(editorRef.current.getValue())
    }
  }

  function handleBlur() {
    if (editorRef.current) {
      onLoad(editorRef.current.getValue())
    }
  }

  return (
    <div className="flex flex-col h-full bg-gray-900 rounded-lg overflow-hidden">
      <div className="flex-1 min-h-0">
        <Editor
          defaultValue={SAMPLE_ALGORITHM_SOURCE}
          language="javascript"
          theme="vs-dark"
          onMount={handleEditorMount}
          onBlur={handleBlur}
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            scrollBeyondLastLine: false,
            wordWrap: 'on',
          }}
        />
      </div>

      <div className="px-4 py-3 bg-gray-800 border-t border-gray-700 flex items-center gap-3">
        <button
          onClick={handleLoad}
          className="px-4 py-2 rounded bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-sm font-medium transition-colors"
        >
          Load Algorithm
        </button>
        {parseError && (
          <p className="text-red-400 text-sm">{parseError}</p>
        )}
      </div>

      <div className="px-4 pb-4">
        <SchemaEditor
          paramDefs={bundle?.paramSchema ?? []}
          onSchemaOverride={onSchemaOverride}
        />
      </div>
    </div>
  )
}
