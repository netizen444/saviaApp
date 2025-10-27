import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileModel } from '../../../../core/models/profileModel.model';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth';
import { ProfileService } from '../../../../core/services/profileService';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css'],
})
export class Profile implements OnInit {
  profile: ProfileModel | null = null;
  isLoading = true;
  errorMessage: string | null = null;

  private authService = inject(AuthService);
  private profileService = inject(ProfileService);
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    
    const routeId = this.route.snapshot.paramMap.get('id');
    let idToLoad: number | null = null;
    
    if (routeId && routeId !== 'edit') { // Verifica que no sea el segmento 'edit'
        // Si hay ID en la URL, lo usamos (para ver otro perfil)
        idToLoad = Number(routeId);
        this.loadProfile(idToLoad); // Llama al método con ID (GET /v1/profile/{id})
    } else {
        // Si NO hay ID en la URL (/profile), cargamos el perfil del usuario logueado
        this.loadMyProfile(); // Llama al nuevo método sin ID (GET /v1/profile)
    }
  }

  // 💡 ESTE ES EL MÉTODO QUE FALTABA
  loadMyProfile(): void {
    // Usa el endpoint GET /v1/profile (para el usuario logueado)
    this.isLoading = true;
    this.profileService.getMyProfile().subscribe({
      next: (response) => {
        this.profile = response.data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error al cargar mi perfil:', err);
        this.errorMessage = 'Error al cargar tu perfil. Asegúrate de que existe.';
        this.isLoading = false;
      },
    });
  }

  loadProfile(id: number): void {
    this.isLoading = true;
    this.profileService.getProfile(id).subscribe({
      next: (response) => {
        this.profile = response.data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error al cargar perfil:', err);
        this.errorMessage = 'Error al cargar el perfil.';
        this.isLoading = false;
      },
    });
  }
}