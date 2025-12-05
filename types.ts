export type Difficulty = "Easy" | "Medium" | "Hard";

export interface StartupIdea {
  id: string;
  name: string;
  category: string;
  difficulty: Difficulty;
  timeEstimate: string;
  techStack: string[];
  coreIdea: string;
  validation: string[];
  mvp: string[];
  stretch: string[];
  uiHint: string;
  ignitePrompt: string;
  readmeSummary: string;
  isFavorite?: boolean;
  savedAt?: string;
}

export interface EmailTemplateData {
  recipientName?: string;
  idea: StartupIdea;
}