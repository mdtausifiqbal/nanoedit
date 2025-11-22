export interface ImageFile {
  data: string; // Base64 string
  mimeType: string;
  preview: string; // Object URL for preview
}

export interface EditState {
  isLoading: boolean;
  error: string | null;
  generatedImage: string | null; // Base64 data URL
}

export enum AppStatus {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}
