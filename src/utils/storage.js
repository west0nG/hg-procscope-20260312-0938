const STORAGE_KEY = 'procscope_api_config';

/**
 * Read the API config from localStorage.
 * @returns {import('../types.js').ApiConfig | null}
 */
export function getApiConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.provider !== 'string' || typeof parsed.apiKey !== 'string') {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Save the API config to localStorage.
 * @param {import('../types.js').ApiConfig} config
 */
export function setApiConfig(config) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
}

/**
 * Remove the API config from localStorage.
 */
export function clearApiConfig() {
  localStorage.removeItem(STORAGE_KEY);
}
