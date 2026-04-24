/// <reference types="vite/client" />

import { AdaptationInput, AdaptationResult, ResumeFilePayload, SaveResultPayload } from './shared/types';

declare global {
  interface Window {
    resumeApp: {
      openResumeFile: () => Promise<ResumeFilePayload>;
      adaptResume: (payload: AdaptationInput) => Promise<AdaptationResult>;
      saveResult: (payload: SaveResultPayload) => Promise<void>;
    };
  }
}
