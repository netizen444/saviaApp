import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'http://127.0.0.1:8000/api/users';
  private http = inject(HttpClient);

  getUsers(): Observable<{ status: string; data: User[] }> {
    return this.http.get<{ status: string; data: User[] }>(this.apiUrl);
  }

  getUser(id: number): Observable<{ status: string; data: User }> {
    return this.http.get<{ status: string; data: User }>(`${this.apiUrl}/${id}`);
  }

  create(data: Omit<User, 'id'>): Observable<{ status: string; message: string; data: User }> {
    return this.http.post<{ status: string; message: string; data: User }>(this.apiUrl, data);
  }

  update(
    id: number,
    data: Partial<User>
  ): Observable<{ status: string; message: string; data: User }> {
    return this.http.put<{ status: string; message: string; data: User }>(
      `${this.apiUrl}/${id}`,
      data
    );
  }

  delete(id: number): Observable<{ status: string; message: string }> {
    return this.http.delete<{ status: string; message: string }>(`${this.apiUrl}/${id}`);
  }
}
