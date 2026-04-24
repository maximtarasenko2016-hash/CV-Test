import fs from 'node:fs/promises';
import { Packer, Paragraph, Document } from 'docx';

export async function saveAsTxt(filePath: string, content: string): Promise<void> {
  await fs.writeFile(filePath, content, 'utf-8');
}

export async function saveAsDocx(filePath: string, content: string): Promise<void> {
  const doc = new Document({
    sections: [
      {
        children: content.split('\n').map((line) => new Paragraph(line))
      }
    ]
  });

  const buffer = await Packer.toBuffer(doc);
  await fs.writeFile(filePath, buffer);
}
