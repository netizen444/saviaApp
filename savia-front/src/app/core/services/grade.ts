import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class GradesService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8000/api';

  getManualGrades(studentId: number): Observable<{ grades: any[] }> {
    return this.http.get<{ grades: any[] }>(`${this.apiUrl}/students/${studentId}/manual-grades`);
  }

  addManualGrade(studentId: number, data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/students/${studentId}/add-manual-grade`, data);
  }

  // grades.service.ts
    analyzeStudent(studentId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/ai/analyze-student`, { student_id: studentId });
    }
}
