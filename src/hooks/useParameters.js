import { useState, useCallback, useEffect } from 'react';

/**
 * Hook for managing procedural generation parameters.
 *
 * @param {import('../types').ParamDef[]|null} paramSchema - Input parameter definitions
 * @returns {{ currentParams: import('../types').CurrentParams, updateParam: (name: string, value: number) => void, resetParams: () => void }}
 */
export function useParameters(paramSchema) {
  const [currentParams, setCurrentParams] = useState({});

  // Build defaults object from schema
  const buildDefaults = useCallback((schema) => {
    if (!schema || schema.length === 0) return {};
    return schema.reduce((acc, paramDef) => {
      acc[paramDef.name] = paramDef.default;
      return acc;
    }, {});
  }, []);

  // Reset to defaults whenever paramSchema changes
  useEffect(() => {
    setCurrentParams(buildDefaults(paramSchema));
  }, [paramSchema, buildDefaults]);

  // Update a single parameter value
  const updateParam = useCallback((name, value) => {
    setCurrentParams(prev => ({ ...prev, [name]: value }));
  }, []);

  // Reset all parameters to their default values from paramSchema
  const resetParams = useCallback(() => {
    setCurrentParams(buildDefaults(paramSchema));
  }, [paramSchema, buildDefaults]);

  return { currentParams, updateParam, resetParams };
}
