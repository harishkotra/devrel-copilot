export type ProviderType = 'gemini' | 'openai' | 'openrouter' | 'ollama';

export interface ProviderSettings {
  apiKey: string;
  baseUrl?: string;
  model?: string;
}

export interface AppSettings {
  activeProvider: ProviderType;
  providers: Record<ProviderType, ProviderSettings>;
}

export const DEFAULT_SETTINGS: AppSettings = {
  activeProvider: 'gemini',
  providers: {
    gemini: { apiKey: '', model: 'gemini-3.1-pro-preview' },
    openai: { apiKey: '', model: 'gpt-4o' },
    openrouter: { apiKey: '', model: 'anthropic/claude-3.5-sonnet' },
    ollama: { apiKey: '', baseUrl: 'http://localhost:11434', model: 'llama3' },
  },
};
