import { AdaptationInput, AdaptationResult } from '../../shared/types';

export interface AIProvider {
  adaptResume(input: AdaptationInput): Promise<AdaptationResult>;
}
