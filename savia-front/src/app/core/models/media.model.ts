// In src/app/core/models/media.model.ts

export interface Media {
  id: number;
  path: string;
  filename: string;
  mime_type: string;
  type: string;
  size: number;
  alt_text: string | null;
  uploaded_by_user_id: number | null;
  attachable_id: number;
  attachable_type: string;
  created_at: string;
  updated_at: string;
  
  // Add the new 'url' property here
  url?: string;
}