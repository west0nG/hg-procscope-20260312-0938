import { useState, useRef } from 'react'

/**
 * @param {{ paramDef: import('../types').ParamDef, currentValue: number, onChangeCommitted: (name: string, value: number) => void }} props
 */
export default function ParamSlider({ paramDef, currentValue, onChangeCommitted }) {
  const [localValue, setLocalValue] = useState(currentValue)
  const debounceRef = useRef(null)

  const handleRangeChange = (e) => {
    const value = paramDef.type === 'int' ? parseInt(e.target.value, 10) : parseFloat(e.target.value)
    setLocalValue(value)

    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }
    debounceRef.current = setTimeout(() => {
      onChangeCommitted(paramDef.name, value)
    }, 150)
  }

  const handleNumberChange = (e) => {
    const raw = e.target.value
    const value = paramDef.type === 'int' ? parseInt(raw, 10) : parseFloat(raw)
    if (!isNaN(value)) {
      setLocalValue(value)
      onChangeCommitted(paramDef.name, value)
    }
  }

  return (
    <div className="flex flex-col gap-1 py-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-300 font-mono">{paramDef.name}</span>
        <span className="text-sm text-gray-400 font-mono">{localValue}</span>
      </div>
      <div className="flex items-center gap-3">
        <input
          type="range"
          min={paramDef.min}
          max={paramDef.max}
          step={paramDef.step}
          value={localValue}
          onChange={handleRangeChange}
          className="flex-1 h-2 accent-indigo-500 cursor-pointer"
        />
        <input
          type="number"
          min={paramDef.min}
          max={paramDef.max}
          step={paramDef.step}
          value={localValue}
          onChange={handleNumberChange}
          className="w-20 px-2 py-1 text-sm bg-gray-800 border border-gray-600 rounded text-right font-mono text-gray-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>
    </div>
  )
}
