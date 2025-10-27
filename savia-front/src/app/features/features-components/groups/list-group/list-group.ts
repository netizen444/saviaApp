import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { GroupService } from '../../../../core/services/group';

@Component({
  selector: 'app-list-group',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './list-group.html',
  styleUrl: './list-group.css'
})
export class ListGroup implements OnInit {
  private groupService = inject(GroupService);
  private router = inject(Router);

  groups = signal<any[]>([]);
  isLoading = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.loadGroups();
  }

  loadGroups() {
    this.isLoading.set(true);
    this.error.set(null);

    this.groupService.getGroups().subscribe({
      next: (res) => {
        this.groups.set(res.data || res); // depende cómo te devuelva tu API
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set('Error al cargar los grupos');
        this.isLoading.set(false);
      },
    });
  }

  goToCreate() {
    this.router.navigate(['/create-groups']);
  }

  goToDetail(groupId: number) {
    this.router.navigate(['/groups', groupId]);
  }

  deleteGroup(groupId: number) {
    if (!confirm('¿Seguro que deseas eliminar este grupo?')) return;

    this.groupService.deleteGroup(groupId).subscribe({
      next: () => {
        this.groups.update((current) => current.filter((g) => g.id !== groupId));
      },
      error: () => alert('Error al eliminar el grupo'),
    });
  }
}