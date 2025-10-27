// src/app/features/ai-tool/ai-tool.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { v4 as uuidv4 } from 'uuid';
import { AiApiService } from '../../core/services/ai-api';

@Component({
  selector: 'app-ai-tool',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-tool.html',
  styleUrl: './ai-tool.css'
})
export class AiTool implements OnInit{

public inputText: string = '';
  public aiResponse: string = '';
  public isLoading: boolean = false;
  public errorMessage: string | null = null;
  private sessionId: string; // Declara la variable para el ID de sesión

  constructor(private aiApiService: AiApiService) {
    this.sessionId = uuidv4(); // Asigna el valor aquí
  }

  ngOnInit() {
    this.sessionId = uuidv4(); // Genera un ID de sesión único
  }

  submitToAI() {
    this.isLoading = true;
    this.errorMessage = null;
    this.aiResponse = '';
    
    this.aiApiService.processTextWithAI(this.inputText, this.sessionId).subscribe({
      next: (response) => {
        // La estructura de la respuesta ahora es la que definiste en tu controlador
        this.aiResponse = response.response;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al llamar a la API de IA:', error);
        this.errorMessage = error.error.message;
        this.isLoading = false;
      }
    });
  }
}