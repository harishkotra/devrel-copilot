import { Modal, Input, Select, Button } from './ui';
import { type AppSettings, type ProviderType } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onSave: (settings: AppSettings) => void;
}

export function SettingsModal({ isOpen, onClose, settings, onSave }: SettingsModalProps) {
  const handleProviderChange = (provider: ProviderType) => {
    onSave({ ...settings, activeProvider: provider });
  };

  const handleSettingChange = (provider: ProviderType, key: string, value: string) => {
    onSave({
      ...settings,
      providers: {
        ...settings.providers,
        [provider]: {
          ...settings.providers[provider],
          [key]: value,
        },
      },
    });
  };

  const activeSettings = settings.providers[settings.activeProvider];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="AI Provider Settings">
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Active Provider</label>
          <Select 
            value={settings.activeProvider} 
            onChange={(e) => handleProviderChange(e.target.value as ProviderType)}
          >
            <option value="gemini">Google Gemini (Default)</option>
            <option value="openai">OpenAI</option>
            <option value="openrouter">OpenRouter</option>
            <option value="ollama">Ollama (Local)</option>
          </Select>
          <p className="text-xs text-zinc-500">Gemini uses the system API key by default if none is provided.</p>
        </div>

        <div className="space-y-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">API Key</label>
            <Input 
              type="password" 
              placeholder={settings.activeProvider === 'gemini' ? 'Optional (uses system key)' : 'Enter API Key'}
              value={activeSettings.apiKey}
              onChange={(e) => handleSettingChange(settings.activeProvider, 'apiKey', e.target.value)}
            />
          </div>

          {(settings.activeProvider === 'ollama' || settings.activeProvider === 'openrouter') && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Base URL</label>
              <Input 
                placeholder="https://api.example.com/v1"
                value={activeSettings.baseUrl || ''}
                onChange={(e) => handleSettingChange(settings.activeProvider, 'baseUrl', e.target.value)}
              />
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Model Name</label>
            <Input 
              placeholder="e.g. gpt-4o, llama3, etc."
              value={activeSettings.model || ''}
              onChange={(e) => handleSettingChange(settings.activeProvider, 'model', e.target.value)}
            />
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button onClick={onClose}>Done</Button>
        </div>
      </div>
    </Modal>
  );
}
