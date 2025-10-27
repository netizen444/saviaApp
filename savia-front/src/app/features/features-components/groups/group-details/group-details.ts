import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GroupService } from '../../../../core/services/group';

@Component({
  selector: 'app-group-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './group-details.html',
  styleUrl: './group-details.css'
})
export class GroupDetails implements OnInit {
  private groupService = inject(GroupService);
  private route = inject(ActivatedRoute);

  group = signal<any | null>(null);
  members = signal<any[]>([]);
  loading = signal<boolean>(true);
  message = signal<string>('');

  ngOnInit() {
    const groupId = Number(this.route.snapshot.paramMap.get('id'));
    if (groupId) this.loadGroup(groupId);
  }

  loadGroup(groupId: number) {
    this.loading.set(true);
    this.groupService.getGroupDetails(groupId).subscribe({
      next: (res) => {
        this.group.set(res.group);
        this.members.set(res.members);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        console.error('Error cargando grupo', err);
        this.message.set('❌ No se pudo cargar la información del grupo');
      },
    });
  }

  removeStudent(studentId: number) {
    const group = this.group();
    if (!group) return;

    this.groupService.removeStudent(group.id, studentId).subscribe({
      next: () => {
        this.members.update((prev) => prev.filter((m) => m.id !== studentId));
        this.message.set('✅ Estudiante eliminado del grupo');
      },
      error: (err) => {
        console.error(err);
        this.message.set('❌ Error al eliminar estudiante');
      },
    });
  }
}