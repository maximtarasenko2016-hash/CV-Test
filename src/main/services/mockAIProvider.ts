import { AIProvider } from '../types/ai';
import { AdaptationInput, AdaptationResult } from '../../shared/types';

export class MockAIProvider implements AIProvider {
  async adaptResume(input: AdaptationInput): Promise<AdaptationResult> {
    const baseSkills = {
      TOP: ['Стратегическое лидерство', 'Управление P&L', 'Трансформация бизнеса'],
      Middle: ['Операционное управление', 'Кросс-функциональная координация', 'Оптимизация процессов'],
      Executive: ['Исполнительская дисциплина', 'Управление задачами', 'Командное взаимодействие']
    };

    const keySkills = [
      ...baseSkills[input.level],
      `Экспертиза в отрасли: ${input.industry}`,
      'Аналитическое мышление',
      'Коммуникация с заинтересованными сторонами'
    ];

    const experience = [
      `Переформулируйте достижения с фокусом на ${input.industry.toLowerCase()} и измеримые KPI.`,
      `Подчеркните релевантность ответственности к уровню ${input.level}.`,
      'Добавьте больше численных результатов: рост выручки, сокращение издержек, SLA, NPS и т.д.'
    ];

    const weakPoints = [
      'Недостаточно измеримых результатов в части опыта.',
      'Профиль в резюме не отражает целевую роль достаточно четко.',
      'Ключевые навыки требуют привязки к отраслевым инструментам и практикам.'
    ];

    const summary = `Профессионал уровня ${input.level} с подтвержденным опытом в направлении «${input.industry}». Фокус на достижении бизнес-результатов, системном улучшении процессов и эффективном взаимодействии с командами.`;

    const finalResumeVersion = [
      '## Профессиональный профиль',
      summary,
      '',
      '## Ключевые навыки',
      ...keySkills.map((skill) => `- ${skill}`),
      '',
      '## Адаптированный опыт',
      ...experience.map((item) => `- ${item}`)
    ].join('\n');

    return {
      summary,
      keySkills,
      adaptedExperience: experience,
      weakPoints,
      finalResumeVersion
    };
  }
}
