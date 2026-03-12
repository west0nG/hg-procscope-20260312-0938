import { useState } from 'react';

/**
 * @param {{ isOpen: boolean, onSave: (config: {provider: string, apiKey: string}) => void, onClose: () => void }} props
 */
export default function ApiKeyModal({ isOpen, onSave, onClose }) {
  const [provider, setProvider] = useState('openai');
  const [apiKey, setApiKey] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  function handleSave() {
    if (!provider || !apiKey.trim()) {
      setError('Please select a provider and enter an API key.');
      return;
    }
    setError('');
    onSave({ provider, apiKey: apiKey.trim() });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Configure API Key</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors text-xl leading-none"
            aria-label="Close"
          >
            &times;
          </button>
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-400 mb-2">Provider</p>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-gray-200 cursor-pointer">
              <input
                type="radio"
                name="provider"
                value="openai"
                checked={provider === 'openai'}
                onChange={() => setProvider('openai')}
                className="accent-green-400"
              />
              OpenAI
            </label>
            <label className="flex items-center gap-2 text-gray-200 cursor-pointer">
              <input
                type="radio"
                name="provider"
                value="anthropic"
                checked={provider === 'anthropic'}
                onChange={() => setProvider('anthropic')}
                className="accent-green-400"
              />
              Anthropic
            </label>
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm text-gray-400 mb-1" htmlFor="apiKeyInput">
            API Key
          </label>
          <input
            id="apiKeyInput"
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="sk-..."
            className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-green-400"
          />
        </div>

        {error && (
          <p className="text-red-400 text-sm mb-3">{error}</p>
        )}

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600 active:bg-gray-500 text-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded bg-green-600 hover:bg-green-500 active:bg-green-700 text-white font-medium transition-colors"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
