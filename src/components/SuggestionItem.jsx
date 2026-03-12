/**
 * @param {{ suggestion: { param: string, direction: 'increase'|'decrease'|'hold', rationale: string } }} props
 */
export default function SuggestionItem({ suggestion }) {
  const { param, direction, rationale } = suggestion

  const directionConfig = {
    increase: { icon: '↑', color: 'text-green-400' },
    decrease: { icon: '↓', color: 'text-red-400' },
    hold:     { icon: '—', color: 'text-gray-400' },
  }

  const { icon, color } = directionConfig[direction] ?? directionConfig.hold

  return (
    <div className="flex items-start gap-3 py-2 border-b border-gray-700 last:border-0">
      <span className={`text-lg font-bold leading-tight mt-0.5 ${color}`} aria-label={direction}>
        {icon}
      </span>
      <div className="flex flex-col">
        <span className="text-sm font-semibold font-mono text-gray-200">{param}</span>
        <span className="text-xs text-gray-400 mt-0.5">{rationale}</span>
      </div>
    </div>
  )
}
