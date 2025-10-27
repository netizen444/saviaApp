import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8000/api';

  uploadGradeFile(studentId: number, file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.apiUrl}/students/${studentId}/upload-grade-file`, formData);
  }

  addComment(studentId: number, comment: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/students/${studentId}/comment`, { comment });
  }

  getStudentData(studentId: number): Observable<{ files: any[]; comments: any[] }> {
    return this.http.get<{ files: any[]; comments: any[] }>(
      `${this.apiUrl}/students/${studentId}/data`
    );
  }

  getStudents(): Observable<{ data: any[] }> {
    return this.http.get<{ data: any[] }>(`${this.apiUrl}/students`);
  }

  getGroups(studentId: number): Observable<{ groups: any[] }> {
    return this.http.get<{ groups: any[] }>(
      `${this.apiUrl}/students/${studentId}/groups`
    );
  }

  getGroupDetails(studentId: number, groupId: number): Observable<{ group: any }> {
    return this.http.get<{ group: any }>(
      `${this.apiUrl}/students/${studentId}/groups/${groupId}`
    );
  }

}
