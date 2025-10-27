import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { catchError, of, switchMap, tap } from 'rxjs';
import { ProfileModel } from '../../../../core/models/profileModel.model';
import { ProfileService } from '../../../../core/services/profileService';

@Component({
  selector: 'app-profile-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './profile-edit.html',
  styleUrl: './profile-edit.css'
})
export class ProfileEdit implements OnInit {
    profileForm: FormGroup;
  profileId: number | null = null;
  selectedFile: File | null = null;
  previewUrl: string | null = null;
  isLoading = false;

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private profileService = inject(ProfileService);

  constructor() {
    this.profileForm = this.fb.group({
      nickname: ['', Validators.required],
      gender: ['', Validators.required],
      bio: [''],
      birth_date: [''], // ✅ Campo incluido, listo para enviar
      media: [null]
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.params['id'];
    this.profileId = idParam ? +idParam : null;
    if (this.profileId) {
      this.loadProfile(this.profileId);
    }
  }

  loadProfile(id: number): void {
    this.isLoading = true;
    this.profileService.getProfile(id).pipe(
      tap((response: any) => {
        const profile: ProfileModel = response.data;
        if (profile) {
          // Si el back-end envía una fecha ISO, patchValue la maneja bien con input[type=date]
          this.profileForm.patchValue(profile); 
          if (profile.attachable) {
            this.previewUrl = profile.attachable.url ?? null;
          }
        }
        this.isLoading = false;
      }),
      catchError(err => {
        console.error('Error al cargar perfil:', err);
        this.isLoading = false;
        return of(null);
      })
    ).subscribe();
  }

  onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.previewUrl = URL.createObjectURL(file);
    }
  }

  onSubmit(): void {
    if (this.profileForm.invalid || !this.profileId) {
      this.profileForm.markAllAsTouched();
      return;
    }

    const rawData = this.profileForm.value;
    this.isLoading = true;
    
    // 💡 Paso clave: Crear un payload limpio con solo los campos de la base de datos.
    const updatePayload = {
      nickname: rawData.nickname,
      gender: rawData.gender,
      bio: rawData.bio,
      birth_date: rawData.birth_date,
      // 'is_complete' no es parte del formulario, se puede omitir o agregar
      // is_complete: rawData.is_complete, 
    };

    if (this.selectedFile) {
      // Caso 1: Hay nuevo archivo. Subimos primero la media.
      this.profileService.uploadProfileMedia(this.profileId, this.selectedFile).pipe(
        switchMap(() => {
          // Después de subir la media (que asocia la imagen), actualizamos los campos de texto
          return this.profileService.updateProfileById(this.profileId!, updatePayload);
        }),
        tap(() => {
          this.isLoading = false;
          this.router.navigate(['/profile', this.profileId]);
        }),
        catchError(err => {
          console.error('Error al actualizar perfil (con media):', err);
          this.isLoading = false;
          return of(null);
        })
      ).subscribe();
    } else {
      // Caso 2: NO HAY ARCHIVO NUEVO. Solo actualizamos los campos de texto.
      this.profileService.updateProfileById(this.profileId!, updatePayload).pipe(
        tap(() => {
          this.isLoading = false;
          this.router.navigate(['/profile', this.profileId]);
        }),
        catchError(err => {
          console.error('Error al actualizar perfil:', err);
          this.isLoading = false;
          return of(null);
        })
      ).subscribe();
    }
  }

  goBack(): void {
    // Si estás en /profile/edit/1, navegar a /profile/1
    this.router.navigate(['/profile', this.profileId]); 
  }

}