export interface Note {
  id?: number; // Legacy ID
  _id?: string;
  uuid: string;
  icon: string;
  pinned: boolean;
  title: string;
  content: string;
  date: string;
  user_id: string;
  lastSaveAt?: string;
  tags: number[]; // Liste d'IDs de tags
  selected?: boolean;
  updated_at?: number;
  content_type?: string;
}

export interface Tag {
  uuid: string;
  _id?: string;
  id: number;
  active: boolean;
  name: string;
  color: string;
  user_id: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
