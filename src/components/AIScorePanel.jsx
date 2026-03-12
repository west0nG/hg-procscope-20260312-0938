import SuggestionItem from './SuggestionItem';

/**
 * @param {{
 *   report: import('../types').QualityReport|null,
 *   loading: boolean,
 *   error: string|null,
 *   onAnalyze: () => void,
 *   apiConfig: import('../types').ApiConfig|null,
 *   onOpenSettings: () => void
 * }} props
 */
export default function AIScorePanel({ report, loading, error, onAnalyze, apiConfig, onOpenSettings }) {
  const handleButtonClick = () => {
    if (apiConfig === null) {
      onOpenSettings();
    } else {
      onAnalyze();
    }
  };

  const buttonLabel = apiConfig === null ? 'Configure API Key →' : 'Analyze with AI';

  return (
    <div className="bg-gray-900 text-gray-100 rounded-lg p-4 flex flex-col gap-4">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-gray-300 uppercase tracking-wide">AI Analysis</span>
        <button
          onClick={onOpenSettings}
          className="text-gray-400 hover:text-gray-200 transition-colors p-1 rounded"
          aria-label="Open settings"
        >
          ⚙
        </button>
      </div>

      {/* Analyze button */}
      <button
        onClick={handleButtonClick}
        disabled={loading}
        className="w-full py-2 px-4 rounded bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium transition-colors"
      >
        {buttonLabel}
      </button>

      {/* Loading state */}
      {loading && (
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <div className="w-4 h-4 border-2 border-gray-500 border-t-indigo-400 rounded-full animate-spin" />
          <span>Analyzing...</span>
        </div>
      )}

      {/* Error state */}
      {error && !loading && (
        <div className="flex items-center justify-between bg-red-900/40 border border-red-700 rounded p-3 text-sm">
          <span className="text-red-300">{error}</span>
          <button
            onClick={onAnalyze}
            className="ml-3 text-red-300 hover:text-red-100 underline whitespace-nowrap"
          >
            Retry
          </button>
        </div>
      )}

      {/* Report display */}
      {report && !loading && (
        <div className="flex flex-col gap-4">
          {/* Overall score */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">Overall Score</span>
            <span className="text-3xl font-bold text-white">{report.overallScore}</span>
          </div>

          {/* Gauge bars */}
          <div className="flex flex-col gap-2">
            {[
              { label: 'Coherence', value: report.breakdown.coherence },
              { label: 'Variety', value: report.breakdown.variety },
              { label: 'Playability', value: report.breakdown.playability },
            ].map(({ label, value }) => (
              <div key={label} className="flex flex-col gap-1">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>{label}</span>
                  <span>{value}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-indigo-500 h-2 rounded-full transition-all"
                    style={{ width: `${value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Suggestions */}
          {report.suggestions && report.suggestions.length > 0 && (
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
                Suggestions
              </span>
              <div className="bg-gray-800 rounded p-2">
                {report.suggestions.map((suggestion, i) => (
                  <SuggestionItem key={i} suggestion={suggestion} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
