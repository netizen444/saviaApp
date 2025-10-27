import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { User } from '../../../../core/models/user.model';
import { UserService } from '../../../../core/services/user';

@Component({
  selector: 'app-user-show',
  imports: [CommonModule, RouterModule],
  templateUrl: './user-show.html',
  styleUrl: './user-show.css'
})
export class UserShow implements OnInit {
  // We'll store the user data here
  user: User | undefined;
  isLoading = true;

  // Dependency injection
  private userService = inject(UserService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  ngOnInit(): void {
    const userId = this.route.snapshot.params['id'];
    if (userId) {
      this.loadUserData(userId);
    } else {
      // Redirect if no user ID is provided in the URL
      this.router.navigate(['/users']);
    }
  }

  loadUserData(id: number): void {
    this.userService.getUser(id).subscribe({
      next: (response) => {
        this.user = response.data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error al cargar los datos del usuario', err);
        this.isLoading = false;
        // Optionally redirect to a not found page or user list
        this.router.navigate(['/users']);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/users']);
  }
}