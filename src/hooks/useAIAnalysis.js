import { useState, useCallback, useEffect } from 'react';
import { analyzeGrids } from '../services/aiService.js';
import { getApiConfig, setApiConfig as saveApiConfig } from '../utils/storage.js';

/**
 * Hook for AI-powered grid quality analysis.
 *
 * @returns {{
 *   report: import('../types.js').QualityReport | null,
 *   loading: boolean,
 *   error: string | null,
 *   analyze: (grids: import('../types.js').GeneratedGrids, currentParams: import('../types.js').CurrentParams, paramDefs: import('../types.js').ParamDef[]) => Promise<void>,
 *   apiConfig: import('../types.js').ApiConfig | null,
 *   setApiConfig: (config: import('../types.js').ApiConfig) => void
 * }}
 */
export function useAIAnalysis() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [apiConfig, setApiConfigState] = useState(null);

  // Hydrate apiConfig from localStorage on mount
  useEffect(() => {
    const stored = getApiConfig();
    if (stored) {
      setApiConfigState(stored);
    }
  }, []);

  /**
   * Persist config to localStorage and update state.
   * @param {import('../types.js').ApiConfig} config
   */
  const setApiConfig = useCallback((config) => {
    saveApiConfig(config);
    setApiConfigState(config);
  }, []);

  /**
   * Analyze grids with the configured AI provider.
   * @param {import('../types.js').GeneratedGrids} grids
   * @param {import('../types.js').CurrentParams} currentParams
   * @param {import('../types.js').ParamDef[]} paramDefs
   */
  const analyze = useCallback(
    async (grids, currentParams, paramDefs) => {
      setLoading(true);
      setError(null);
      try {
        const result = await analyzeGrids(grids, currentParams, paramDefs, apiConfig);
        setReport(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    [apiConfig]
  );

  return { report, loading, error, analyze, apiConfig, setApiConfig };
}
