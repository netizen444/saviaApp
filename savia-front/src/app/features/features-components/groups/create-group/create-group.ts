import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { GroupService } from '../../../../core/services/group';

@Component({
  selector: 'app-create-group',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './create-group.html',
  styleUrl: './create-group.css'
})
export class CreateGroup implements OnInit {
  private fb = inject(FormBuilder);
  private groupService = inject(GroupService);
  private router = inject(Router);

  form!: FormGroup;

  // señales reactivas
  isLoading = signal(false);
  message = signal<string | null>(null);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(255)]],
      subject: ['', [Validators.required, Validators.maxLength(255)]],
      description: [''],
      code: ['', [Validators.required, Validators.maxLength(20)]],
      start_date: ['', Validators.required],
      end_date: [''],
    });
  }

  onSubmit() {
    if (this.form.invalid) return;

    this.isLoading.set(true);
    this.error.set(null);
    this.message.set(null);

    this.groupService
      .createGroup(this.form.value)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (res) => {
          this.message.set('Grupo creado exitosamente');
          this.form.reset();
          setTimeout(() => this.router.navigate(['/list-groups']), 1500);
        },
        error: (err) => {
          this.error.set(err.error?.message || 'Error al crear el grupo');
        },
      });
  }

  get f() {
    return this.form.controls;
  }
}