import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AiService } from '../../../core/services/aiService';

@Component({
  selector: 'app-tutoring-agent',
  imports: [CommonModule, FormsModule],
  templateUrl: './tutoring-agent.html',
  styleUrl: './tutoring-agent.css'
})
export class TutoringAgent {
  topic = '';
  studentResponse = '';
  studentName = 'Camila'; // o puedes pedirlo al usuario
  sessionId = 'tutor_session_1';
  aiFeedback: string | null = null;
  isLoading = false;
  error: string | null = null;

  constructor(private aiService: AiService) {}

  onSubmit() {
    if (!this.topic.trim() || !this.studentResponse.trim()) return;

    this.isLoading = true;
    this.error = null;

    const payload = {
      topic: this.topic,
      student_response: this.studentResponse,
      student_name: this.studentName,
      session_id: this.sessionId
    };

    this.aiService.submitTutoringSession(payload).subscribe({
      next: (res) => {
        this.aiFeedback = res.full_response;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Error al conectar con el tutor inteligente. Inténtalo de nuevo.';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  splitFeedback(): string[] {
    if (!this.aiFeedback) return [];
    // Divide por doble salto de línea (asumiendo que el LLM respeta el formato)
    return this.aiFeedback.split(/\n\s*\n/).filter(part => part.trim());
  }
}