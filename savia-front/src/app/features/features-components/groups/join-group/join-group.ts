import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GroupService } from '../../../../core/services/group';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-join-group',
  imports: [CommonModule, FormsModule],
  templateUrl: './join-group.html',
  styleUrl: './join-group.css'
})
export class JoinGroup {
  private groupService = inject(GroupService);

  groupCode = signal<string>('');
  message = signal<string>('');
  loading = signal<boolean>(false);
  joinedGroup = signal<any | null>(null);

  joinGroup() {
    const code = this.groupCode().trim();
    if (!code) {
      this.message.set('⚠️ Debes ingresar un código de grupo');
      return;
    }

    this.loading.set(true);
    this.message.set('');

    this.groupService.joinGroup(code).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.joinedGroup.set(res.group);
        this.message.set('✅ Te has unido exitosamente al grupo');
      },
      error: (err: HttpErrorResponse) => {
        this.loading.set(false);
        if (err.status === 409) {
          this.message.set('⚠️ Ya perteneces a este grupo');
        } else if (err.status === 404) {
          this.message.set('❌ Código inválido');
        } else {
          this.message.set('❌ Error al unirte al grupo');
        }
      },
    });
  }
}