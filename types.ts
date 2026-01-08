
export interface User {
  id: string;
  email: string;
  password?: string;
  createdAt: string;
}

export interface SharedFile {
  id: string;
  userId: string | null;
  name: string;
  size: number;
  type: string;
  uploadDate: string;
  url: string;
  downloads: number;
  isPublic: boolean;
}

export interface UploadProgress {
  id: string;
  name: string;
  progress: number;
  status: 'uploading' | 'completed' | 'error';
}
