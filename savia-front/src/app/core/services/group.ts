import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StudentUser } from '../models/student.model';

// Definición de interfaces para tipos de datos
interface GroupCreationData {
  name: string;
  subject: string;
  description?: string;
  code?: string;
  start_date?: string;
  end_date?: string;
}

interface GroupResponse {
  message: string;
  group: any; // Define una interfaz Group más detallada si es necesario
}

@Injectable({
  providedIn: 'root',
})
export class GroupService {
  private apiUrl = 'http://localhost:8000/api/groups'; // Asegúrate de usar la URL base de tu API
  private http = inject(HttpClient);

  createGroup(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  getGroups(): Observable<{ data: any[] }> {
    return this.http.get<{ data: any[] }>(this.apiUrl);
  }

  deleteGroup(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  addStudent(groupId: number, studentId: number) {
    return this.http.post(`${this.apiUrl}/${groupId}/add-student`, { student_id: studentId });
  }

  removeStudent(groupId: number, studentId: number) {
    return this.http.delete(`${this.apiUrl}/${groupId}/remove-student/${studentId}`);
  }

  joinGroup(code: string) {
    return this.http.post<{ message: string; group: any }>(
      `${this.apiUrl}/join`,
      { code }
    );
  }

  getGroupDetails(id: number) {
    return this.http.get<{ group: any; members: any[] }>(`${this.apiUrl}/${id}`);
  }
}
