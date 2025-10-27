import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '../../../../core/models/user.model';
import { AuthService } from '../../../../core/services/auth';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { ProfileService } from '../../../../core/services/profileService';

@Component({
  selector: 'app-profile-onboarding',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './profile-onboarding.html',
  styleUrl: './profile-onboarding.css'
})
export class ProfileOnboarding implements OnInit {
  profileForm!: FormGroup;
  currentUser!: User | null;
  isLoading = false;
  errorMessage: string | null = null;
  
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private profileService: ProfileService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Escucha los cambios en el usuario para inicializar el formulario
    this.authService.currentUser.subscribe(user => {
      this.currentUser = user;
      if (user) {
        this.initForm(user);
      }
    });
  }

  private initForm(user: User): void {
    const profile = user.profile; 
    this.profileForm = this.fb.group({
      nickname: [profile?.nickname, [Validators.required, Validators.minLength(3)]],
      gender: [profile?.gender],
      description: [profile?.bio],
    });
  }

  onSubmit(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = null;

    this.profileService.updateProfile(this.profileForm.value).subscribe({
      next: (response) => {
        this.isLoading = false;
        // El backend responde con el perfil actualizado
        // Refresca el estado del usuario para que el guard funcione correctamente
        this.authService.refreshUser(); 
        this.router.navigate(['/dashboard']);
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message || 'Ocurrió un error al actualizar el perfil.';
      }
    });
  }
}