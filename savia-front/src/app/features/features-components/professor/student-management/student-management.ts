import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../../../core/services/student';

@Component({
  selector: 'app-student-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-management.html',
  styleUrl: './student-management.css'
})
export class StudentManagement implements OnInit {
  private studentService = inject(StudentService);

  students = signal<any[]>([]);
  selectedStudentId = signal<number | null>(null);
  selectedFile = signal<File | null>(null);
  comment = signal<string>('');
  message = signal<string>('');

  files = signal<any[]>([]);
  comments = signal<any[]>([]);
  loading = signal<boolean>(false);

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.studentService.getStudents().subscribe({
      next: (res) => this.students.set(res.data),
      error: (err) => console.error('Error cargando estudiantes', err),
    });
  }

  onStudentChange() {
    const id = this.selectedStudentId();
    if (!id) return;
    this.loadStudentData(id);
  }

  loadStudentData(id: number) {
    this.loading.set(true);
    this.studentService.getStudentData(id).subscribe({
      next: (res) => {
        this.files.set(res.files);
        this.comments.set(res.comments);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.loading.set(false);
      },
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    this.selectedFile.set(file);
  }

  uploadFile() {
    const id = this.selectedStudentId();
    const file = this.selectedFile();

    if (!id || !file) {
      this.message.set('⚠️ Selecciona un estudiante y un archivo.');
      return;
    }

    this.studentService.uploadGradeFile(id, file).subscribe({
      next: () => {
        this.message.set('✅ Archivo subido correctamente.');
        this.loadStudentData(id);
      },
      error: (err) => {
        console.error(err);
        this.message.set('❌ Error al subir el archivo.');
      },
    });
  }

  addComment() {
    const id = this.selectedStudentId();
    const text = this.comment().trim();

    if (!id || !text) {
      this.message.set('⚠️ Escribe un comentario.');
      return;
    }

    this.studentService.addComment(id, text).subscribe({
      next: () => {
        this.message.set('💬 Comentario agregado.');
        this.comment.set('');
        this.loadStudentData(id);
      },
      error: (err) => {
        console.error(err);
        this.message.set('❌ Error al agregar comentario.');
      },
    });
  }
}