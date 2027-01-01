export interface ApiKeys {
  compatible?: { baseUrl: string; key: string };
  anthropic: string;
  openai: string;
  google: string;
}

export type DisplayMode = 'notification' | 'popup';

export interface CustomModel {
  model: string;
  provider: 'compatible' | 'anthropic' | 'openai' | 'google';
}

export const OPENAI_REASONING_EFFORTS = ['none', 'low', 'medium', 'high', 'xhigh', 'max'] as const;

export type OpenAIReasoningEffort = (typeof OPENAI_REASONING_EFFORTS)[number];

export interface Config {
  compatibleBaseUrl?: string;
  modelHistory?: Partial<
    Record<
      'local' | 'compatible' | 'chatgpt' | 'openai' | 'anthropic' | 'google',
      { modelId: string; customModel: string }
    >
  >;
  targetLanguage: string;
  secondaryLanguage: string;
  isPaused: boolean;
  aiModel: string;
  autoCloseOnBlur?: boolean;
  autoCloseAfterFiveMinutes?: boolean;
  customPrompt: string;
  maxInputCharacters: number;
  displayMode: DisplayMode;
  customModel?: CustomModel;
  openaiReasoningEfforts?: Partial<Record<string, OpenAIReasoningEffort | null>>;
  openaiFastModels?: string[];
  chatgptReasoningEfforts?: Partial<Record<string, OpenAIReasoningEffort | null>>;
  customLanguages?: string[];
  enableStreaming?: boolean;
  openAtLogin?: boolean;
  popupFontSize?: number;
  popupSize?: { width: number; height: number };
}

export interface SavedConfig extends Config {
  fallbackLanguage?: string; // For migration
}
