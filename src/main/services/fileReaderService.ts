import fs from 'node:fs/promises';
import path from 'node:path';
import mammoth from 'mammoth';
import pdfParse from 'pdf-parse';

const SUPPORTED_EXTENSIONS = ['.pdf', '.docx', '.txt'];

export async function readResumeFile(filePath: string): Promise<string> {
  const extension = path.extname(filePath).toLowerCase();

  if (!SUPPORTED_EXTENSIONS.includes(extension)) {
    throw new Error('Неподдерживаемый формат файла. Разрешены PDF, DOCX, TXT.');
  }

  if (extension === '.txt') {
    return fs.readFile(filePath, 'utf-8');
  }

  if (extension === '.docx') {
    const buffer = await fs.readFile(filePath);
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }

  const buffer = await fs.readFile(filePath);
  const parsed = await pdfParse(buffer);
  return parsed.text;
}
