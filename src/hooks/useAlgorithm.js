import { useState, useCallback, useEffect } from 'react';
import { parseAlgorithm, mergeSchemaOverride } from '../services/algorithmParser.js';
import { SAMPLE_ALGORITHM_SOURCE } from '../services/sampleAlgorithm.js';

/**
 * Hook for loading, parsing, and managing the current procedural generation algorithm.
 *
 * @returns {{
 *   bundle: import('../types.js').AlgorithmBundle | null,
 *   parseError: string | null,
 *   loadAlgorithm: (source: string, schemaOverride?: import('../types.js').ParamDef[] | null) => void,
 *   schemaOverride: import('../types.js').ParamDef[] | null,
 *   setSchemaOverride: (schema: import('../types.js').ParamDef[] | null) => void,
 * }}
 */
export function useAlgorithm() {
  /** @type {[import('../types.js').AlgorithmBundle | null, Function]} */
  const [bundle, setBundle] = useState(null);
  /** @type {[string | null, Function]} */
  const [parseError, setParseError] = useState(null);
  /** @type {[import('../types.js').ParamDef[] | null, Function]} */
  const [schemaOverride, setSchemaOverride] = useState(null);

  /**
   * Parse source and optionally merge a schema override, then update state.
   * On parse failure, keeps the previous valid bundle intact.
   *
   * @param {string} source
   * @param {import('../types.js').ParamDef[] | null | undefined} [override]
   */
  const loadAlgorithm = useCallback((source, override) => {
    const result = parseAlgorithm(source);

    if (result.error) {
      setParseError(result.error);
      // Keep the previous bundle so the app remains functional
      return;
    }

    // Parse succeeded — clear any previous error
    setParseError(null);

    let paramSchema = result.paramSchema;
    const effectiveOverride = override !== undefined ? override : schemaOverride;
    if (effectiveOverride && effectiveOverride.length > 0) {
      paramSchema = mergeSchemaOverride(paramSchema, effectiveOverride);
    }

    /** @type {import('../types.js').AlgorithmBundle} */
    const newBundle = {
      fn: result.fn,
      source,
      paramSchema,
    };

    setBundle(newBundle);
  }, [schemaOverride]);

  // On initial mount, load the sample algorithm so the app starts with a working state.
  useEffect(() => {
    loadAlgorithm(SAMPLE_ALGORITHM_SOURCE, null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    bundle,
    parseError,
    loadAlgorithm,
    schemaOverride,
    setSchemaOverride,
  };
}
