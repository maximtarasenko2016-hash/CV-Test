export type ResumeLevel = 'TOP' | 'Middle' | 'Executive';

export type PresetIndustry =
  | 'IT'
  | 'Финансы'
  | 'Маркетинг'
  | 'Продажи'
  | 'HR'
  | 'Производство'
  | 'Консалтинг'
  | 'Другое';

export interface AdaptationInput {
  resumeText: string;
  level: ResumeLevel;
  industry: string;
}

export interface AdaptationResult {
  summary: string;
  keySkills: string[];
  adaptedExperience: string[];
  weakPoints: string[];
  finalResumeVersion: string;
}

export type ProcessingStatus = 'idle' | 'reading' | 'adapting' | 'done' | 'error';

export interface ResumeFilePayload {
  fileName: string;
  text: string;
}

export interface SaveResultPayload {
  fileName: string;
  content: string;
  format: 'txt' | 'docx';
}
