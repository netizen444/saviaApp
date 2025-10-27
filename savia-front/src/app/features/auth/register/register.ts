import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { PublicNavbar } from "../../landing/components/public-navbar/public-navbar";
import { CommonModule } from '@angular/common';

@Component({  
  selector: 'app-register',
  standalone: true,
  imports: [RouterModule, ReactiveFormsModule, PublicNavbar,CommonModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css'], // ✅ plural correcto
})
export class Register implements OnInit {
  registerForm: FormGroup;
  bluePanelClass = 'animate-fade-in-right'; // 🔹 a nimación inicial

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: [null, Validators.required],
      password: ['', [Validators.required, Validators.minLength(8)]],
      password_confirmation: ['', Validators.required],
    });
  }

  ngOnInit(): void {}

  register(): void {
    if (this.registerForm.valid) {
      this.authService.register(this.registerForm.value).subscribe({
        next: (response) => {
          console.log('Registro exitoso', response);
          this.router.navigate(['/auth/login']);
        },
        error: (error) => {
          console.error('Error en el registro', error);
          alert('Error en el registro. Por favor, revisa tus datos y el rol.');
        },
      });
    }
  }

  goToLogin(event: Event) {
  event.preventDefault();
  
  // Animar panel y formulario
  this.bluePanelClass = 'animate-slide-out-right';
  const formContainer = document.querySelector('.form-container');
  formContainer?.classList.add('animate-slide-out-right');

  setTimeout(() => {
    this.router.navigate(['/auth/login']);
  }, 500); // coincide con duración de animación
}
}