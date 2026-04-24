import { contextBridge, ipcRenderer } from 'electron';
import { AdaptationInput, AdaptationResult, ResumeFilePayload, SaveResultPayload } from '../shared/types';

contextBridge.exposeInMainWorld('resumeApp', {
  openResumeFile: (): Promise<ResumeFilePayload> => ipcRenderer.invoke('resume:open-file'),
  adaptResume: (payload: AdaptationInput): Promise<AdaptationResult> =>
    ipcRenderer.invoke('resume:adapt', payload),
  saveResult: (payload: SaveResultPayload): Promise<void> => ipcRenderer.invoke('resume:save-result', payload)
});
