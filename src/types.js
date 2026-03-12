/**
 * @typedef {{ name: string, type: 'float'|'int', min: number, max: number, default: number, step: number }} ParamDef
 * @typedef {{ fn: Function, source: string, paramSchema: ParamDef[] }} AlgorithmBundle
 * @typedef {Record<string, number>} CurrentParams
 * @typedef {number[][][]} GeneratedGrids   // [seedIndex][row][col], 0=floor 1=wall
 * @typedef {{ provider: 'openai'|'anthropic', apiKey: string }} ApiConfig
 * @typedef {{
 *   overallScore: number,
 *   breakdown: { coherence: number, variety: number, playability: number },
 *   suggestions: Array<{ param: string, direction: 'increase'|'decrease'|'hold', rationale: string }>,
 *   bestSeedIndex: number
 * }} QualityReport
 */
