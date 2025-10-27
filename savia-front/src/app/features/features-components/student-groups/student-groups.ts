import { Component, inject, OnInit, signal } from '@angular/core';
import { StudentService } from '../../../core/services/student';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-student-groups',
  imports: [RouterLink],
  templateUrl: './student-groups.html',
  styleUrl: './student-groups.css'
})
export class StudentGroups implements OnInit {
  private studentService = inject(StudentService);
  private authService = inject(AuthService); // <-- inyecta el AuthService

  groups = signal<any[]>([]);
  loading = signal(true);
  message = signal('');

  ngOnInit() {
    const studentId = this.authService.getLoggedInUserId();

    if (!studentId) {
      // Si el usuario aún no está cargado, intentamos refrescarlo
      this.authService.refreshUser();

      // Esperamos un poco a que cargue el usuario (simple pero efectivo)
      setTimeout(() => {
        const refreshedId = this.authService.getLoggedInUserId();
        if (refreshedId) {
          this.loadGroups(refreshedId);
        } else {
          this.message.set('⚠️ No se pudo obtener la información del estudiante.');
          this.loading.set(false);
        }
      }, 1000);
      return;
    }

    this.loadGroups(studentId);
  }

  loadGroups(studentId: number) {
    this.loading.set(true);
    this.studentService.getGroups(studentId).subscribe({
      next: (res) => {
        this.groups.set(res.groups);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.message.set('❌ Error cargando grupos');
        this.loading.set(false);
      },
    });
  }
}