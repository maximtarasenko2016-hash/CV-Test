import React, { useMemo, useState } from 'react';
import { StatusBadge } from './components/StatusBadge';
import { AdaptationResult, PresetIndustry, ProcessingStatus, ResumeLevel } from '../shared/types';

const industries: PresetIndustry[] = [
  'IT',
  'Финансы',
  'Маркетинг',
  'Продажи',
  'HR',
  'Производство',
  'Консалтинг',
  'Другое'
];

const levels: ResumeLevel[] = ['TOP', 'Middle', 'Executive'];

export function App(): JSX.Element {
  const [status, setStatus] = useState<ProcessingStatus>('idle');
  const [error, setError] = useState<string>('');
  const [resumeText, setResumeText] = useState<string>('');
  const [fileName, setFileName] = useState<string>('');
  const [level, setLevel] = useState<ResumeLevel | ''>('');
  const [industry, setIndustry] = useState<PresetIndustry | ''>('');
  const [customIndustry, setCustomIndustry] = useState<string>('');
  const [result, setResult] = useState<AdaptationResult | null>(null);

  const actualIndustry = useMemo(() => {
    if (industry === 'Другое') {
      return customIndustry.trim();
    }
    return industry;
  }, [industry, customIndustry]);

  const handleUpload = async (): Promise<void> => {
    try {
      setError('');
      setStatus('reading');
      const payload = await window.resumeApp.openResumeFile();
      setFileName(payload.fileName);
      setResumeText(payload.text.trim());
      setStatus('done');
    } catch (uploadError) {
      setStatus('error');
      setError(uploadError instanceof Error ? uploadError.message : 'Не удалось прочитать файл.');
    }
  };

  const handleAdapt = async (): Promise<void> => {
    try {
      setError('');
      if (!resumeText.trim()) {
        throw new Error('Файл не выбран.');
      }
      if (!level) {
        throw new Error('Не выбран уровень адаптации.');
      }
      if (!actualIndustry) {
        throw new Error('Не выбрана отрасль.');
      }

      setStatus('adapting');
      const adaptation = await window.resumeApp.adaptResume({
        resumeText,
        level,
        industry: actualIndustry
      });
      setResult(adaptation);
      setStatus('done');
    } catch (adaptError) {
      setStatus('error');
      setError(adaptError instanceof Error ? adaptError.message : 'Ошибка адаптации резюме.');
    }
  };

  const handleCopy = async (): Promise<void> => {
    if (!result) {
      return;
    }
    await navigator.clipboard.writeText(result.finalResumeVersion);
  };

  const handleSave = async (format: 'txt' | 'docx'): Promise<void> => {
    if (!result) {
      return;
    }
    await window.resumeApp.saveResult({
      fileName: fileName.replace(/\.[^/.]+$/, '') || 'adapted_resume',
      content: result.finalResumeVersion,
      format
    });
  };

  return (
    <main className="container">
      <h1>Адаптер резюме (MVP)</h1>
      <p className="subtitle">Загрузите резюме и адаптируйте его под уровень должности и отрасль.</p>

      <StatusBadge status={status} />
      {error && <div className="error">{error}</div>}

      <section className="card">
        <h2>1. Upload resume</h2>
        <button onClick={handleUpload}>Загрузить резюме (PDF/DOCX/TXT)</button>
        {fileName && <p className="filename">Файл: {fileName}</p>}
        {resumeText && (
          <textarea value={resumeText} readOnly rows={8} aria-label="Извлеченный текст резюме" />
        )}
      </section>

      <section className="card">
        <h2>2. Choose target level</h2>
        <div className="inline-options">
          {levels.map((item) => (
            <label key={item}>
              <input
                type="radio"
                checked={level === item}
                onChange={() => setLevel(item)}
                name="level"
              />
              {item}
            </label>
          ))}
        </div>

        <h2>3. Choose industry</h2>
        <select value={industry} onChange={(e) => setIndustry(e.target.value as PresetIndustry)}>
          <option value="">Выберите отрасль</option>
          {industries.map((item) => (
            <option value={item} key={item}>
              {item}
            </option>
          ))}
        </select>

        {industry === 'Другое' && (
          <input
            placeholder="Введите отрасль"
            value={customIndustry}
            onChange={(e) => setCustomIndustry(e.target.value)}
          />
        )}
      </section>

      <section className="card">
        <h2>4. Generate adapted resume</h2>
        <button onClick={handleAdapt}>Адаптировать резюме</button>
      </section>

      {result && (
        <section className="card result">
          <h2>5. Copy or save result</h2>
          <h3>Summary</h3>
          <p>{result.summary}</p>

          <h3>Key Skills</h3>
          <ul>{result.keySkills.map((skill) => <li key={skill}>{skill}</li>)}</ul>

          <h3>Adapted Experience</h3>
          <ul>{result.adaptedExperience.map((item) => <li key={item}>{item}</li>)}</ul>

          <h3>Weak Points</h3>
          <ul>{result.weakPoints.map((item) => <li key={item}>{item}</li>)}</ul>

          <h3>Final Resume Version</h3>
          <textarea value={result.finalResumeVersion} readOnly rows={10} />

          <div className="actions">
            <button onClick={handleCopy}>Скопировать результат</button>
            <button onClick={() => handleSave('txt')}>Сохранить в TXT</button>
            <button onClick={() => handleSave('docx')}>Сохранить в DOCX</button>
          </div>
        </section>
      )}
    </main>
  );
}
