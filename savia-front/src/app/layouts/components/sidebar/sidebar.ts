import { CommonModule } from '@angular/common';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  inject,
  OnInit,
  ViewEncapsulation,
} from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { map, Observable, Subscription, tap } from 'rxjs';

// Definición de la interfaz para los datos (Buena práctica)
interface MenuItem {
  icon: string;
  text: string;
  path: string;
  allowedRoles?: string[]; // opcional, si no se pone → visible para todos
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class Sidebar implements OnInit {
  public authService = inject(AuthService);

  private toggleSubscription!: Subscription; // Para gestionar la suscripción

menuItems: MenuItem[] = [
  {
    // Ícono para la administración de usuarios
    icon: 'users',
    text: 'Usuarios',
    path: '/users',
    allowedRoles: ['admin', 'super_admin'],
  },
  {
    // Ícono para la gestión de grupos
    icon: 'list-checks', 
    text: 'Grupos',
    path: '/list-groups',
    allowedRoles: ['admin', 'super_admin', 'profesor', 'Profesor'],
  },
  {
    // Ícono para unirse (llave)
    icon: 'key', 
    text: 'Unirse a grupo',
    path: '/join-group',
    allowedRoles: ['admin', 'super_admin', 'profesor', 'estudiante'],
  },
  {
    // Ícono para funcionalidad de IA (estrella o cerebro)
    icon: 'sparkles', 
    text: 'IA - General',
    path: '/ai',
    allowedRoles: ['admin', 'super_admin', 'profesor', 'estudiante'],
  },
  {
    // Ícono para la gestión de estudiantes (gorro de graduación)
    icon: 'graduation-cap',
    text: 'Estudiantes',
    path: '/student-management',
    allowedRoles: ['admin', 'super_admin', 'profesor'],
  },
  {
    // Ícono para el perfil personal (persona)
    icon: 'user-circle',
    text: 'Perfil',
    path: '/profile',
    allowedRoles: ['admin', 'super_admin', 'profesor', 'estudiante'],
  },
  {
    // Ícono para las notas manuales (lápiz o lista)
    icon: 'clipboard-list', 
    text: 'Notas Manuales',
    path: '/student-manual-grades',
    allowedRoles: ['admin', 'super_admin', 'profesor'],
  },
  {
    // Ícono para los grupos del estudiante (maletín)
    icon: 'folder-dot', 
    text: 'Mis Grupos',
    path: '/student-groups',
    allowedRoles: ['admin', 'super_admin', 'estudiante'],
  },
  {
    // Ícono para el tutor de IA (robot)
    icon: 'robot', 
    text: 'IA Tutor',
    path: '/ai-teaching-assistant',
    allowedRoles: ['admin', 'super_admin', 'estudiante'],
  }
];

  filteredMenuItems$: Observable<MenuItem[]> = this.authService.currentUser.pipe(
    map((user) => {
      if (!user) return [];

      // Extraemos los nombres de los roles del usuario
      const userRoleNames = user.roles.map((role) => role.name);

      return this.menuItems.filter((item) => {
        // Si no tiene restricción → visible para todos
        if (!item.allowedRoles) return true;

        // Si alguno de los roles del usuario está permitido
        return item.allowedRoles.some((role) => userRoleNames.includes(role));
      });
    })
  );

  ngOnInit(): void {
    const userStream = this.authService.currentUser.pipe(
      tap((user) => {
        console.log('Datos del usuario en Sidebar:', user);
      })
    );
  }

  ngOnDestroy(): void {
    // Buenas prácticas: Limpiar la suscripción para evitar memory leaks
    if (this.toggleSubscription) {
      this.toggleSubscription.unsubscribe();
    }
  }
}
