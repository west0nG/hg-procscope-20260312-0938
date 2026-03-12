import { inferBounds } from '../utils/paramHeuristics.js';

/**
 * Parse a generator function source string, extract its parameter schema,
 * and evaluate it into a callable function.
 *
 * @param {string} source - A string containing a function expression with
 *   a single destructured object argument with defaults.
 * @returns {{ fn: Function|null, paramSchema: import('../types.js').ParamDef[], error: string|null }}
 */
export function parseAlgorithm(source) {
  /** @type {import('../types.js').ParamDef[]} */
  const paramSchema = [];

  // Extract destructured args: ({ paramA = 1, paramB = 0.5, ... })
  const argsMatch = source.match(/\(\s*\{([^}]+)\}\s*\)/);
  if (argsMatch) {
    const argsBody = argsMatch[1];
    // Match: name = defaultValue pairs (handles int and float defaults)
    const paramRegex = /(\w+)\s*=\s*(-?[\d.]+)/g;
    let m;
    while ((m = paramRegex.exec(argsBody)) !== null) {
      const name = m[1];
      const defaultVal = parseFloat(m[2]);
      const bounds = inferBounds(name, defaultVal);
      paramSchema.push({
        name,
        type: bounds.type,
        min: bounds.min,
        max: bounds.max,
        default: defaultVal,
        step: bounds.step,
      });
    }
  }

  // Evaluate the function
  try {
    // Wrap in a return statement so new Function returns it
    const wrappedSource = `return (${source.trim()})`;
    // eslint-disable-next-line no-new-func
    const fn = new Function('params', wrappedSource)();
    return { fn, paramSchema, error: null };
  } catch (err) {
    return { fn: null, paramSchema, error: err.message };
  }
}

/**
 * Merge a manual JSON schema override on top of the auto-detected schema.
 * Override values win field-by-field.
 *
 * @param {import('../types.js').ParamDef[]} detected
 * @param {Partial<import('../types.js').ParamDef>[]} override
 * @returns {import('../types.js').ParamDef[]}
 */
export function mergeSchemaOverride(detected, override) {
  // Build a map from detected schema
  const map = {};
  for (const param of detected) {
    map[param.name] = { ...param };
  }

  // Apply overrides
  for (const ov of override) {
    if (!ov.name) continue;
    if (map[ov.name]) {
      map[ov.name] = { ...map[ov.name], ...ov };
    } else {
      // New param not in detected schema
      map[ov.name] = ov;
    }
  }

  // Preserve original order, then append new entries
  const result = detected.map((p) => map[p.name]);
  for (const ov of override) {
    if (ov.name && !detected.find((p) => p.name === ov.name)) {
      result.push(map[ov.name]);
    }
  }

  return result;
}
