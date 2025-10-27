import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UserService } from '../../../../core/services/user';
import { Role } from '../../../../core/models/role.model';
import { RoleService } from '../../../../core/services/role';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css'
})
export class UserForm implements OnInit {
  userForm: FormGroup;
  isEditMode: boolean = false;
  userId: number | null = null;
  roles: Role[] = [];

  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private roleService = inject(RoleService); // Asume que tienes un servicio de roles
  public router = inject(Router);
  private route = inject(ActivatedRoute);

  constructor() {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(255)]],
      last_name: ['', [Validators.maxLength(255)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(255)]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      role_id: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.userId = this.route.snapshot.params['id'];
    this.isEditMode = !!this.userId;

    this.getRoles();

    if (this.isEditMode) {
      this.userForm.get('password')?.clearValidators();
      this.userForm.get('password')?.updateValueAndValidity();
      this.loadUserData();
    }
  }

  getRoles(): void {
    this.roleService.getRoles().subscribe({
      next: (response) => this.roles = response.data,
      error: (err) => console.error('Error al cargar roles', err),
    });
  }

  loadUserData(): void {
    if (this.userId) {
      this.userService.getUser(this.userId).subscribe({
        next: (response) => {
          const user = response.data;

          // Verifica que user.roles existe y no está vacío antes de acceder
        const roleId = user.roles && user.roles.length > 0 ? user.roles[0].id : null;

          this.userForm.patchValue({
            name: user.name,
            last_name: user.last_name,
            email: user.email,
            role_id: roleId,
          });
        },
        error: (err) => console.error('Error al cargar datos del usuario', err),
      });
    }
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const userData = this.userForm.value;
    // El backend espera un array de IDs de roles
    // userData.roles = [userData.role_id];
    // delete userData.role_id;

    // El objeto userData ya tiene la estructura correcta para el backend:
    // { ..., role_id: '2' }
    // Y tu backend validará y usará 'role_id' correctamente.

    if (this.isEditMode && this.userId) {
      // Si la contraseña no ha cambiado, no la enviamos
      if (!userData.password) {
        delete userData.password;
      }
      this.userService.update(this.userId, userData).subscribe({
        next: () => {
          this.router.navigate(['/users']);
        },
        error: (err) => console.error('Error al actualizar el usuario', err),
      });
    } else {
      this.userService.create(userData).subscribe({
        next: () => {
          this.router.navigate(['/users']);
        },
        error: (err) => console.error('Error al crear el usuario', err),
      });
    }
  }
}