/**
 * Infer parameter bounds from a parameter name and its default value.
 * @param {string} name
 * @param {number} defaultVal
 * @returns {{ min: number, max: number, step: number, type: 'float'|'int' }}
 */
export function inferBounds(name, defaultVal) {
  // Float in (0, 1]: range [0,1] step 0.01, type 'float'
  if (!Number.isInteger(defaultVal) && defaultVal > 0 && defaultVal <= 1) {
    return { min: 0, max: 1, step: 0.01, type: 'float' };
  }

  const intVal = Math.round(defaultVal);

  // Int <= 10: range [1, defaultVal*5] step 1, type 'int'
  if (intVal <= 10) {
    return { min: 1, max: Math.max(intVal * 5, 1), step: 1, type: 'int' };
  }

  // Int > 10: range [1, defaultVal*4] step 1, type 'int'
  return { min: 1, max: Math.max(intVal * 4, 1), step: 1, type: 'int' };
}
