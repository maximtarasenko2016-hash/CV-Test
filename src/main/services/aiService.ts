import { config } from 'dotenv';
import { AdaptationInput, AdaptationResult } from '../../shared/types';
import { AIProvider } from '../types/ai';
import { MockAIProvider } from './mockAIProvider';

config();

export class AIService {
  private provider: AIProvider;

  constructor(provider?: AIProvider) {
    this.provider = provider ?? new MockAIProvider();
  }

  async adaptResume(input: AdaptationInput): Promise<AdaptationResult> {
    // Здесь можно добавить выбор провайдера через env (OPENAI_API_KEY и т.д.)
    return this.provider.adaptResume(input);
  }
}
