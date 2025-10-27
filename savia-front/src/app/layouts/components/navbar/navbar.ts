import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../../core/services/auth';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private authService = inject(AuthService);

  // Tu método de logout existente
  logout() {
    this.authService.logout().subscribe({
      next: () => {
        // Redirigido a la página de login por el servicio
      },
    });
  }
  // ESTADO INTERNO: El sidebar maneja su propio estado (sustituye al JS del sidebar)
  active: boolean = false;

  // Estado interno para la activación del menú (funcionalidad original de la clase 'active')
  activeItem: string = 'Home';
}
