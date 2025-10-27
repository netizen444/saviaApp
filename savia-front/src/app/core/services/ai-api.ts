// src/app/services/ai-api.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AiApiService {

  private apiUrl = 'http://localhost:8000/api'; // La URL de tu API de Laravel

  constructor(private http: HttpClient) { }

  /**
   * Envía texto a la API de Laravel para ser procesado por la IA.
   * @param text El texto que se enviará al modelo de IA.
   * @param sessionId El ID único de la sesión de chat.
   * @returns Un Observable con la respuesta de la IA.
   */
  processTextWithAI(text: string, sessionId: string): Observable<any> {
    const payload = {
        text: text,
        session_id: sessionId
    };
    return this.http.post(`${this.apiUrl}/process-text-ai`, payload);
  }
}