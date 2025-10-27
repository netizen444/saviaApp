import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../../core/services/student';
import { GradesService } from '../../../core/services/grade';

@Component({
  selector: 'app-student-manual-grades',
  imports: [CommonModule, FormsModule],
  templateUrl: './student-manual-grades.html',
  styleUrl: './student-manual-grades.css'
})
export class StudentManualGrades implements OnInit {
  students = signal<any[]>([]);
  selectedStudentId = signal<number | null>(null);
  grades = signal<any[]>([]);
  message = signal<string>('');

  gradeData = signal({
    subject: '',
    assessment_type: '',
    grade: '',
    comments: ''
  });

  constructor(
    private studentsService: StudentService,
    private gradesService: GradesService
  ) {}

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.studentsService.getStudents().subscribe({
      next: (res) => this.students.set(res.data),
      error: (err) => console.error('Error cargando estudiantes', err),
    });
  }

  loadGrades() {
    const id = this.selectedStudentId();
    if (!id) return;
    this.gradesService.getManualGrades(id).subscribe({
      next: (res) => this.grades.set(res.grades),
      error: (err) => console.error('Error cargando notas', err),
    });
  }

  addManualGrade() {
    const id = this.selectedStudentId();
    if (!id) return this.message.set('Selecciona un estudiante');

    this.gradesService.addManualGrade(id, this.gradeData()).subscribe({
      next: (res: any) => {
        this.message.set(res.message);
        this.grades.update((prev) => [res.grade, ...prev]);
        this.gradeData.set({ subject: '', assessment_type: '', grade: '', comments: '' });
      },
      error: (err) => {
        console.error(err);
        this.message.set('❌ Error al registrar nota');
      },
    });
  }


  aiAnalysis = signal<string | null>(null);
  isAnalyzing = signal(false);

  requestAiAnalysis() {
  const id = this.selectedStudentId();
  if (!id) return;

  this.isAnalyzing.set(true);
  this.gradesService.analyzeStudent(id).subscribe({
    next: (res: any) => {
      this.aiAnalysis.set(res.analysis);
      this.isAnalyzing.set(false);
    },
    error: (err) => {
      console.error('Error en análisis IA', err);
      this.aiAnalysis.set('⚠️ No se pudo generar el análisis. Intenta más tarde.');
      this.isAnalyzing.set(false);
    }
  });
}
}