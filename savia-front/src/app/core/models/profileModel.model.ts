import { Media } from "./media.model";

export interface ProfileModel {
    id: number;
    user_id: number;
    nickname?: string;
    bio?: string;
    birth_date: string;
    gender: 'male' | 'female' | 'other';
    is_complete: boolean;
    attachable?: Media | null;
    created_at?: string;
    updated_at?: string;
}