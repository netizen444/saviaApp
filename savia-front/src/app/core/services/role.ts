import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Role } from '../models/role.model';

@Injectable({
  providedIn: 'root'
})
export class RoleService {
  private apiUrl = 'http://127.00.0.1:8000/api/roles';
  private http = inject(HttpClient);

  getRoles(): Observable<{ status: string; data: Role[] }> {
    return this.http.get<{ status: string; data: Role[] }>(this.apiUrl);
  }
}