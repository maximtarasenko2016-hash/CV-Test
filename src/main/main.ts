import path from 'node:path';
import { app, BrowserWindow, dialog, ipcMain } from 'electron';
import { readResumeFile } from './services/fileReaderService';
import { AIService } from './services/aiService';
import { AdaptationInput, SaveResultPayload } from '../shared/types';
import { saveAsDocx, saveAsTxt } from './utils/exportUtils';

const aiService = new AIService();

function createWindow(): void {
  const window = new BrowserWindow({
    width: 1200,
    height: 860,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  const devServerUrl = process.env.VITE_DEV_SERVER_URL;
  if (devServerUrl) {
    window.loadURL(devServerUrl);
  } else {
    window.loadFile(path.join(__dirname, '../../renderer/index.html'));
  }
}

app.whenReady().then(() => {
  createWindow();

  ipcMain.handle('resume:open-file', async () => {
    const result = await dialog.showOpenDialog({
      title: 'Выберите резюме',
      filters: [{ name: 'Resume', extensions: ['pdf', 'docx', 'txt'] }],
      properties: ['openFile']
    });

    if (result.canceled || !result.filePaths[0]) {
      throw new Error('Файл не выбран.');
    }

    const filePath = result.filePaths[0];
    const text = await readResumeFile(filePath);
    return { fileName: path.basename(filePath), text };
  });

  ipcMain.handle('resume:adapt', async (_, payload: AdaptationInput) => {
    if (!payload.level) {
      throw new Error('Не выбран уровень адаптации.');
    }
    if (!payload.industry?.trim()) {
      throw new Error('Не выбрана отрасль.');
    }

    return aiService.adaptResume(payload);
  });

  ipcMain.handle('resume:save-result', async (_, payload: SaveResultPayload) => {
    const extension = payload.format === 'docx' ? 'docx' : 'txt';
    const result = await dialog.showSaveDialog({
      title: 'Сохранить адаптированное резюме',
      defaultPath: `${payload.fileName}.${extension}`,
      filters: [
        payload.format === 'docx'
          ? { name: 'DOCX file', extensions: ['docx'] }
          : { name: 'Text file', extensions: ['txt'] }
      ]
    });

    if (result.canceled || !result.filePath) {
      return;
    }

    if (payload.format === 'docx') {
      await saveAsDocx(result.filePath, payload.content);
      return;
    }

    await saveAsTxt(result.filePath, payload.content);
  });

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
