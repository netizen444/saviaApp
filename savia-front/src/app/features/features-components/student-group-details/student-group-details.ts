import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StudentService } from '../../../core/services/student';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-student-group-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-group-details.html',
  styleUrl: './student-group-details.css'
})
export class StudentGroupDetails implements OnInit {
  private studentService = inject(StudentService);
  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);

  group = signal<any | null>(null);
  loading = signal(true);
  message = signal('');

  ngOnInit() {
    const studentId = this.authService.getLoggedInUserId(); // ✅ obtiene el id del usuario real
    const groupId = Number(this.route.snapshot.paramMap.get('id'));

    if (studentId && groupId) this.loadGroup(studentId, groupId);
  }

  loadGroup(studentId: number, groupId: number) {
    this.loading.set(true);
    this.studentService.getGroupDetails(studentId, groupId).subscribe({
      next: (res) => {
        this.group.set(res.group);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.message.set('❌ No se pudo cargar el grupo');
        this.loading.set(false);
      },
    });
  }
}
