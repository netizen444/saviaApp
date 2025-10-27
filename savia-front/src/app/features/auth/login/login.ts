import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { catchError, of } from 'rxjs';
import { LoginCredentials } from '../../../core/models/loginCredentials.model';
import { LoginResponse } from '../../../core/models/loginRespone.model';
import { PublicNavbar } from "../../landing/components/public-navbar/public-navbar";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PublicNavbar],
  templateUrl: './login.html',
  styleUrls: ['./login.css'], // CORRECTO: styleUrls (plural)
})
export class Login implements OnInit {
  loginForm: FormGroup;
  errorMessage: string | null = null;
  availableRoles: string[] = ['profesor', 'estudiante', 'admin'];

  // Control de animación / clases del panel azul
  animateBlue = false;
  bluePanelClass = '';

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      role_name: [null, [Validators.required]],
    });
  }

  ngOnInit(): void {}

  onSubmit() {
    if (this.loginForm.invalid) { return; }

    const credentials: LoginCredentials = this.loginForm.value;

    this.authService
      .login(credentials)
      .pipe(
        catchError((error) => {
          console.error('Error en el login:', error);
          const detailedError = error.error?.message || 'Usuario, contraseña o rol incorrectos.';
          this.errorMessage = detailedError;
          return of(null);
        })
      )
      .subscribe((response: LoginResponse | null) => {
        if (response) {
          this.router.navigate(['/dashboard']);
        } else {
          if (!this.errorMessage) {
            this.errorMessage = 'No se pudo iniciar sesión. Inténtalo de nuevo.';
          }
        }
      });
  }

  // Método llamado desde (click) en la plantilla
  goToRegister(event?: Event) {
    if (event) { event.preventDefault(); }

    // activa clase que hace ANIMACIÓN DE SALIDA del panel azul
    // usa la clase que definiste en CSS (slide out hacia la izquierda)
    this.bluePanelClass = 'animate-slide-out-left';

    // si quieres además que el panel entrante (en la otra página) haga fade-in,
    // puedes coordinar con params, o simplemente navegar después del timeout:
    setTimeout(() => {
      this.router.navigate(['/auth/register']);
    }, 600); // 600ms = duración de la animación
  }
}
