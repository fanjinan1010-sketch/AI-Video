
export interface BookInfo {
  title: string;
  author: string;
  description: string;
  sellingPoints: string;
  targetAudience: string;
  attachments: string[];
}

export interface VideoMaterial {
  id: string;
  thumbnail: string;
  duration: number; // in seconds
  url?: string;
}

export interface Sticker {
  id: string;
  name: string;
  ratio: '3:4' | '9:16';
  templateUrl: string;
  previewUrl: string;
}

export interface StickerConfig {
  stickerId: string | null;
  mainTitleFont: string;
  subTitleFont: string;
  captionFont: string;
}

export interface AudioOption {
  id: string;
  name: string;
  previewUrl: string;
  description?: string;
  avatar?: string;
  gender?: 'male' | 'female';
  category?: string;
  duration?: string;
}

export interface AudioSettings {
  bgmId: string;
  bgmVolume: number;
  voiceId: string;
  voiceVolume: number;
}

export type HistoryStatus = 'EDITING' | 'DRAFT' | 'GENERATING' | 'COMPLETED' | 'FAILED';

export interface HistoryItem {
  id: string;
  bookInfo: BookInfo | null;
  materials: VideoMaterial[];
  copyText: string;
  stickerConfig: StickerConfig;
  audioSettings: AudioSettings;
  videoUrl: string | null;
  thumbnail: string;
  duration: number;
  status: HistoryStatus;
  createTime: number; // timestamp
}
