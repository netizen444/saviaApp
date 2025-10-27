import { Component, inject } from '@angular/core';
import { User } from '../../../../core/models/user.model';
import { UserService } from '../../../../core/services/user';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-list',
  imports: [RouterLink],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserList {

  users: User[] = [];
  private userService = inject(UserService);

  ngOnInit(): void {
    this.userService.getUsers().subscribe({
      next: (response: { status: string, data: User[] }) => {
        this.users = response.data; // <--- Accede a la propiedad 'data'
      },
      error: (err: any) => {
        console.error('Error al obtener usuarios:', err);
      }
    });
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (res) => (this.users = res.data),
      error: (err) => console.error('Error al obtener usuarios:', err),
    });
  }

  deleteUser(id: number): void {
    if (confirm('¿Seguro que deseas eliminar este usuario?')) {
      this.userService.delete(id).subscribe({
        next: () => {
          this.users = this.users.filter((u) => u.id !== id);
        },
        error: (err) => console.error('Error al eliminar usuario:', err),
      });
    }
  }
}
