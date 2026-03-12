import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';
import { encodeGrids } from './gridEncoder.js';

/**
 * Build the system prompt for the AI quality evaluator.
 * @returns {string}
 */
export function buildSystemPrompt() {
  return `You are a spatial quality evaluator for procedurally generated game maps.
You will receive RLE-encoded dungeon grids and current generator parameters.
Evaluate the grids and return a JSON object with the following structure:
{
  "overallScore": <number 0-100>,
  "breakdown": {
    "coherence": <number 0-100>,
    "variety": <number 0-100>,
    "playability": <number 0-100>
  },
  "suggestions": [
    {
      "param": "<parameter name>",
      "direction": "increase" | "decrease" | "hold",
      "rationale": "<brief explanation>"
    }
  ],
  "bestSeedIndex": <integer index of best grid>
}

Scoring rubrics:
- coherence: Are rooms and corridors well-connected? Are walls forming coherent structures?
- variety: Is there interesting spatial variety (open areas, narrow passages, chambers)?
- playability: Would this map be fun to navigate? Avoid too open (boring) or too closed (impassable).
- overallScore: Weighted average of the three breakdown scores.
- suggestions: For each key parameter, suggest whether to increase, decrease, or hold its value to improve quality.
- bestSeedIndex: Which grid sample (0-indexed) looks best overall.

Respond ONLY with valid JSON matching the schema above. No markdown, no explanation outside JSON.`;
}

/**
 * Build the user message for the AI quality evaluator.
 * @param {string} encodedGrids
 * @param {import('../types.js').CurrentParams} currentParams
 * @param {import('../types.js').ParamDef[]} paramDefs
 * @returns {string}
 */
export function buildUserMessage(encodedGrids, currentParams, paramDefs) {
  const paramLines = paramDefs
    .map((p) => `  ${p.name}: ${currentParams[p.name] ?? p.default} (range: ${p.min}–${p.max}, step: ${p.step})`)
    .join('\n');

  return `Current generator parameters:
${paramLines}

Generated grids (RLE encoded, each line is one seed variation):
${encodedGrids}

Please evaluate the map quality and provide parameter suggestions.`;
}

/**
 * Analyze a set of generated grids using an AI provider.
 *
 * @param {import('../types.js').GeneratedGrids} grids
 * @param {import('../types.js').CurrentParams} currentParams
 * @param {import('../types.js').ParamDef[]} paramDefs
 * @param {import('../types.js').ApiConfig} apiConfig
 * @returns {Promise<import('../types.js').QualityReport>}
 */
export async function analyzeGrids(grids, currentParams, paramDefs, apiConfig) {
  const encodedGrids = encodeGrids(grids);
  const systemPrompt = buildSystemPrompt();
  const userMessage = buildUserMessage(encodedGrids, currentParams, paramDefs);

  if (apiConfig.provider === 'openai') {
    const client = new OpenAI({ apiKey: apiConfig.apiKey, dangerouslyAllowBrowser: true });
    const response = await client.chat.completions.create({
      model: 'gpt-4o',
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
    });
    const text = response.choices[0].message.content;
    return JSON.parse(text);
  } else if (apiConfig.provider === 'anthropic') {
    const client = new Anthropic({ apiKey: apiConfig.apiKey, dangerouslyAllowBrowser: true });
    const response = await client.messages.create({
      model: 'claude-opus-4-6',
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: 'user', content: userMessage }],
    });
    const text = response.content[0].text;
    return JSON.parse(text);
  } else {
    throw new Error(`Unknown AI provider: ${apiConfig.provider}`);
  }
}
