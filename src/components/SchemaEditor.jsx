import { useState, useEffect } from 'react';

/**
 * @param {{ paramDefs: import('../types').ParamDef[], onSchemaOverride: (schema: import('../types').ParamDef[]) => void }} props
 */
export default function SchemaEditor({ paramDefs, onSchemaOverride }) {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState('');
  const [parseError, setParseError] = useState('');

  useEffect(() => {
    setText(JSON.stringify(paramDefs, null, 2));
    setParseError('');
  }, [paramDefs]);

  function handleApply() {
    try {
      const parsed = JSON.parse(text);
      if (!Array.isArray(parsed)) {
        setParseError('Schema must be a JSON array.');
        return;
      }
      setParseError('');
      onSchemaOverride(parsed);
    } catch (err) {
      setParseError(`JSON parse error: ${err.message}`);
    }
  }

  return (
    <div className="border border-gray-700 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center justify-between px-4 py-2 bg-gray-800 hover:bg-gray-700 active:bg-gray-600 text-gray-200 text-sm font-medium transition-colors"
      >
        <span>Edit Parameter Schema</span>
        <span className="text-gray-400">{isOpen ? '▲' : '▼'}</span>
      </button>

      {isOpen && (
        <div className="p-4 bg-gray-900">
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setParseError('');
            }}
            rows={12}
            className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-sm text-green-300 font-mono focus:outline-none focus:border-green-400 resize-y"
            spellCheck={false}
          />

          {parseError && (
            <p className="mt-1 text-red-400 text-xs">{parseError}</p>
          )}

          <button
            onClick={handleApply}
            className="mt-3 px-4 py-2 rounded bg-green-600 hover:bg-green-500 active:bg-green-700 text-white text-sm font-medium transition-colors"
          >
            Apply
          </button>
        </div>
      )}
    </div>
  );
}
