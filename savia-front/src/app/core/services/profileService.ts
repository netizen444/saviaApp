import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProfileModel } from '../models/profileModel.model';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private apiUrl = 'http://localhost:8000/api/profile';

  constructor(private http: HttpClient) {}
  
  // 🔹 Método para el usuario logueado (GET /v1/profile)
  getMyProfile(): Observable<{ status: string; data: ProfileModel }> {
    return this.http.get<{ status: string; data: ProfileModel }>(this.apiUrl);
  }

  // 🔹 Mantener método original (NO TOCAR)
  updateProfile(profileData: any): Observable<any> {
    return this.http.put(this.apiUrl, profileData);
  }
  // obtener perfil por id
  getProfile(id: number): Observable<{ status: string; data: ProfileModel }> {
    return this.http.get<{ status: string; data: ProfileModel }>(`${this.apiUrl}/${id}`);
  }

  // actualizar perfil por id
  updateProfileById(id: number, profileData: Partial<ProfileModel>): Observable<{ status: string; data: ProfileModel }> {
    return this.http.put<{ status: string; data: ProfileModel }>(`${this.apiUrl}/${id}`, profileData);
  }

  // subir media asociada al perfil
  uploadProfileMedia(id: number, file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.apiUrl}/${id}/media`, formData);
  }

  // eliminar media asociada
  deleteProfileMedia(id: number, mediaId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}/media/${mediaId}`);
  }
}